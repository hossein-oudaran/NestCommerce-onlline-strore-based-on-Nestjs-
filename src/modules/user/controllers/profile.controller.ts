import { Body, Controller, Get, Post, Put } from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { ProfileService } from "../services/profile.service";

@Controller("user/profile")
@ApiTags("Profile")
@UserAuth()
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async createProfile(@Body() profileDto: CreateProfileDto) {
    return await this.profileService.createProfile(profileDto);
  }

  @Put()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async updateProfile(@Body() updateProfileDto: UpdateProfileDto) {
    return await this.profileService.updateProfile(updateProfileDto);
  }

  @Get()
  async findProfileById() {
    return await this.profileService.findProfileById();
  }
}
