import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Put,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { userService } from "../services/user.service";

@Controller("user")
@ApiTags("User")
export class UserController {
  constructor(private readonly userService: userService) {}

  @Get("/:userId")
  async getUserProfile(@Param("userId", ParseIntPipe) userId: number) {
    return await this.userService.getUserById(userId);
  }

  @Get()
  async find() {
    return await this.userService.find();
  }

  @Put(":id/role/:roleId")
  changeRole(
    @Param("id", ParseIntPipe) userId: number,
    @Param("roleId", ParseIntPipe) roleId: number
  ) {
    return this.userService.changeUserRole(roleId, userId);
  }

  @Delete("/:userId")
  async deleteUser(@Param("userId", ParseIntPipe) userId: number) {
    return await this.userService.deleteUser(userId);
  }
}
