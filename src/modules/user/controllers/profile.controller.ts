import { Body, Controller, Get, Post, Put } from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import {
  AddAdminMobileDto,
  CreateProfileDto,
  UpdateProfileDto,
} from "../dto/profile.dto";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { ProfileService } from "../services/profile.service";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("user/profile")
@ApiTags("Profile")

export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async createProfile(@Body() profileDto: CreateProfileDto) {
    return await this.profileService.createProfile(profileDto);
  }

  @Put()
  @UserAuth()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async updateProfile(@Body() updateProfileDto: UpdateProfileDto) {
    return await this.profileService.updateProfile(updateProfileDto);
  }

  @Get()
  @UserAuth()
  async findProfileById() {
    return await this.profileService.findProfileById();
  }

  @Post("admin/add-mobile")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  @AccessPermission("all_actions")
  async addMobileForAdmin(@Body() addMobileDto: AddAdminMobileDto) {
    return await this.profileService.addMobileForAdmin(addMobileDto);
  }
}
