import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
  UnauthorizedException,
} from "@nestjs/common";
import { AddAdminMobileDto, CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "../entity/user.entity";
import { Repository } from "typeorm";
import { REQUEST } from "@nestjs/core";
import { Request } from "express";
import {
  AuthMessages,
  ConflictMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { ProfileEntity } from "../entity/profile.entity";

import { isDate } from "class-validator";
import { Gender } from "../enum/gender.enum";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";

@Injectable({ scope: Scope.REQUEST })
export class ProfileService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>,
    @InjectRepository(RoleEntity)
    private roleRepository: Repository<RoleEntity>,

    @Inject(REQUEST) private request: Request
  ) {}

  async createProfile(profileDto: CreateProfileDto) {
    const { id: userId } = this.request.user;
    const { bio, birthday, gender, nick_name } = profileDto;
    if (!userId) throw new UnauthorizedException(AuthMessages.PleaseLogin);
    const user = await this.checkExistUserById(userId);

    const userProfile = this.profileRepository.create({
      bio,
      birthday,
      gender,
      nick_name,
      userId,
    });

    user.profile = userProfile;
    await this.profileRepository.save(userProfile);
    await this.userRepository.save(user);
    return {
      message: PublicMessage.CreateProfile,
      userProfile,
    };
  }

  async updateProfile(updateProfileDto: UpdateProfileDto) {
    const { id: userId, profileId } = this.request.user;
    let profile = await this.profileRepository.findOneBy({ userId });
    const { bio, birthday, gender, nick_name } = updateProfileDto;
    if (profile) {
      if (nick_name) profile.nick_name = nick_name;
      if (bio) profile.bio = bio;
      if (birthday && isDate(new Date(birthday))) profile.birthday = birthday;
      if (gender && Object.values(Gender as any).includes(gender))
        profile.gender = gender;
    } else {
      profile = this.profileRepository.create({
        bio,
        birthday,
        gender,
        nick_name,
        userId,
      });
    }
    profile = await this.profileRepository.save(profile);
    if (!profileId) {
      await this.userRepository.update(
        { id: userId },
        { profileId: profile.id }
      );
    }
    return {
      message: PublicMessage.UpdateProfile,
    };
  }

  async findProfileById() {
    const { profileId } = this.request?.user;
    if (!profileId) throw new BadRequestException(NotFoundMessage.Profile);
    const profile = await this.profileRepository.findOne({
      where: { id: profileId },
      relations: { addresses: true, user: true },
      select: {
        user: {
          password: false,
          hashed_refresh_token: false,
          otpId: false,
        },
      },
    });
    if (!profile) throw new NotFoundException(NotFoundMessage.Profile);
    return {
      profile,
    };
  }

  async checkExistUserById(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) throw new NotFoundException(NotFoundMessage.User);
    return user;
  }

  async addMobileForAdmin(addMobileDto:AddAdminMobileDto) {
    const {mobile} = addMobileDto
    const role = await this.roleRepository.findOne({
      where: { title: "SUPER_ADMIN" },
    });
    if (!role) throw new BadRequestException(NotFoundMessage.Admin);
    const adminUser = await this.userRepository.findOne({
      where: { roleId: role.id },
    });
    if (!adminUser) throw new BadRequestException(NotFoundMessage.Admin);
    if (adminUser.mobile)
      throw new ConflictException(ConflictMessage.MobileAlreadyUsed);
    adminUser.mobile = mobile;
    adminUser.mobile_verify = false;

    await this.userRepository.save(adminUser);

    return {
      message: PublicMessage.AdminMobileAdded,
      userId: adminUser.id,
    };
  }
}
