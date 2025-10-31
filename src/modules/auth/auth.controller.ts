import { Body, Controller, Headers, Post, Put } from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CheckOtpDto, SendOtpDto } from "./dto/otp.dto";
import {
  ChangePasswordDto,
  LoginDto,
  ResetPasswordDto,
  SignupDto,
} from "./dto/basic.dto";
import { UserAuth } from "src/common/decorators/auth.decorator";

@Controller("Auth")
@ApiTags("Auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("/send-otp")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  sendOtp(@Body() otpDto: SendOtpDto) {
    return this.authService.sendOtp(otpDto);
  }

  @Post("/check-otp")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  checkOtp(@Body() otpDto: CheckOtpDto) {
    return this.authService.checkOtp(otpDto);
  }

  @Post("/signup")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async register(@Body() signup: SignupDto) {
    return await this.authService.register(signup);
  }

  @Post("/login")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  @Put("/logout")
  @UserAuth()
  async logout() {
    return await this.authService.logout();
  }

  @Put("/change-password")
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async changePassword(@Body() changePasswordDto: ChangePasswordDto) {
    return await this.authService.changePassword(changePasswordDto);
  }
  @Post("password-reset/request-otp")
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async requestPasswordReset(@Body() sendOtpDto: SendOtpDto) {
    return this.authService.requestPasswordReset(sendOtpDto);
  }

  @Post("password-reset/verify-otp")
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async verifyResetOtp(@Body() checkOtpDto: CheckOtpDto) {
    return this.authService.verifyResetOtp(checkOtpDto);
  }

  @Post("reset-password")
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async resetPassword(@Body() resetDto: ResetPasswordDto) {
    return await this.authService.resetPasswordWithToken(resetDto);
  }
}
