import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { RoleDto } from "../dto/rbac.dto";
import { RoleService } from "../services/role.service";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { AccessPermission, Permissions } from "src/common/decorators/rbac.decorator";

@Controller("rbac")
@ApiTags("Role")
@AccessPermission("all actions","write","test7")
@UserAuth()
export class RoleController {
  constructor(private roleService: RoleService) {}

  @Post("/role")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async createRole(@Body() roleDto: RoleDto) {
    return await this.roleService.createRole(roleDto);
  }

  @Get("/role")
  async getRole() {
    return await this.roleService.getRole();
  }

  @Delete("/role/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async deleteRole(@Param("id", ParseIntPipe) id: number) {
    return await this.roleService.deleteRole(id);
  }

  @Put("/role/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async updateRole(
    @Param("id", ParseIntPipe) id: number,
    @Body() roleDto: RoleDto
  ) {
    return await this.roleService.updateRole(roleDto, id);
  }
}
