import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
  UnauthorizedException,
} from "@nestjs/common";
import { CheckOtpDto, SendOtpDto } from "./dto/otp.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "../user/entity/user.entity";
import { Repository } from "typeorm";
import { randomInt } from "crypto";
import { OtpEntity } from "../user/entity/otp.entity";
import { AuthMessages, NotFoundMessage } from "src/common/enum/messages.enum";
import { TTokensPayload } from "./types/payload";
import { JwtService } from "@nestjs/jwt";
import { ChangePasswordDto, LoginDto, SignupDto } from "./dto/basic.dto";
import { compareSync, genSaltSync, hashSync } from "bcrypt";
import { REQUEST } from "@nestjs/core";
import { Request } from "express";
import { IUser } from "../user/interface/user-request.interface";

@Injectable({ scope: Scope.REQUEST })
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(OtpEntity) private otpRepository: Repository<OtpEntity>,
    private jwtService: JwtService,
    @Inject(REQUEST) private request: Request
  ) {}

  async sendOtp(otpDto: SendOtpDto) {
    const { mobile } = otpDto;
    let user = await this.userRepository.findOneBy({ mobile });
    if (!user) {
      user = this.userRepository.create({
        mobile,
      });
      await this.userRepository.save(user);
    }
    await this.createOtpForUser(user);
    return {
      message: AuthMessages.OTPSent,
    };
  }

  async checkOtp(otpDto: CheckOtpDto) {
    const { mobile, code } = otpDto;
    const now = new Date();

    let otp = await this.otpRepository.findOne({
      where: { code },
      relations: { user: true },
    });

    if (!otp) {
      throw new UnauthorizedException(AuthMessages.IncorrectOtp);
    }

    if (otp.expires_in < now) {
      throw new UnauthorizedException(AuthMessages.CodeExpired);
    }

    let user = otp.user;

    if (!user) {
      user = this.userRepository.create({
        mobile,
        mobile_verify: true,
      });
      user = await this.userRepository.save(user);

      otp.user = user;
      otp.userId = user.id;
      await this.otpRepository.save(otp);
    } else if (!user.mobile_verify) {
      user.mobile_verify = true;
      await this.userRepository.save(user);
    }

    const { accessToken, refreshToken } = this.makeTokenForUser({
      id: user.id,
      mobile,
    });

    await this.updateRefreshToken(user?.id, refreshToken);
    return {
      accessToken,
      refreshToken,
      message: "You logged-in successfully",
    };
  }

  async register(signUp: SignupDto) {
    const { email, password, mobile } = signUp;
    const salt = genSaltSync(10);
    const hashedPassword = hashSync(password, salt);
    const existMobile = await this.userRepository.findOneBy({ mobile });
    if (existMobile)
      throw new ConflictException(AuthMessages.AlreadyExistMobile);
    const existUser = await this.userRepository.findOneBy({ email });
    if (existUser) throw new ConflictException(AuthMessages.AlreadyExistEmail);
    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      mobile,
    });
    await this.userRepository.save(user);
    return {
      message: AuthMessages.SignupSuccessfully,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.userRepository.findOneBy({ email });
    if (!user)
      throw new UnauthorizedException(AuthMessages.EmailOrPasswordIsIncorrect);
    const checkPassword = compareSync(password, user.password);
    if (!checkPassword)
      throw new UnauthorizedException(AuthMessages.EmailOrPasswordIsIncorrect);
    const { accessToken, refreshToken } = this.makeTokenForUser({
      id: user.id,
      mobile: user.mobile,
    });
    await this.updateRefreshToken(user?.id, refreshToken);
    return {
      accessToken,
      refreshToken,
      message: AuthMessages.LoginSuccessfully,
    };
  }

  async logout() {
    const { id: userId } = this.request.user;
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException(NotFoundMessage.User);
    if (!user.hashed_refresh_token)
      throw new BadRequestException(AuthMessages.AlreadyLoggedOut);
    await this.userRepository.update(userId, { hashed_refresh_token: null });
    return {
      message: AuthMessages.LogoutSuccessfully,
    };
  }

  async changePassword(changePasswordDto: ChangePasswordDto) {
    const { id } = this.request?.user;
    const { currentPassword, newPassword } = changePasswordDto;
    const user = await this.userRepository.findOneBy({ id });
    if (!user) throw new BadRequestException(AuthMessages.PleaseLogin);
    if (!compareSync(currentPassword, user.password))
      throw new BadRequestException(AuthMessages.IncorrectPassword);
    const salt = genSaltSync(10);
    let newUserPassword = hashSync(newPassword, salt);
    user.password = newUserPassword;
    await this.userRepository.save(user);
    return {
      message: AuthMessages.PasswordChangedSuccessfully,
    };
  }

  async validateAccessToken(token: string) {
    try {
      const payload = this.jwtService.verify<TTokensPayload>(token, {
        secret: process.env.ACCESS_TOKEN_SECRET,
      });
      if (payload && typeof payload === "object") {
        const user = await this.userRepository.findOneBy({ id: payload?.id });
        if (!user) throw new UnauthorizedException(AuthMessages.PleaseLogin);
        return user;
      }
      throw new UnauthorizedException(AuthMessages.PleaseLogin);
    } catch (error) {
      throw new UnauthorizedException(AuthMessages.PleaseLogin);
    }
  }

  async createOtpForUser(user: UserEntity) {
    const code = randomInt(10000, 99999).toString();
    const expiresIn = new Date(new Date().getTime() + 1000 * 60 * 2);
    let otp = await this.otpRepository.findOneBy({ userId: user.id });
    if (otp) {
      if (otp.expires_in > new Date())
        throw new BadRequestException("Otp code not expired");
      otp.code = code;
      otp.expires_in = expiresIn;
    } else {
      otp = this.otpRepository.create({
        code,
        expires_in: expiresIn,
        userId: user.id,
      });
    }
    otp = await this.otpRepository.save(otp);
    user.otpId = otp.id;
    user = await this.userRepository.save(user);
    return {
      code: otp.code,
    };
  }

  makeTokenForUser(payload: TTokensPayload) {
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.ACCESS_TOKEN_SECRET,
      expiresIn: "30d",
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.REFRESH_TOKEN_SECRET,
      expiresIn: "1y",
    });
    return {
      accessToken,
      refreshToken,
    };
  }

  async updateRefreshToken(userId: number, refreshToken: string) {
    const hashed = hashSync(refreshToken, 10);
    await this.userRepository.update(userId, {
      hashed_refresh_token: hashed,
    });
  }

}
