import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,

} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { PermissionService } from "../services/permission.service";
import { PermissionDto } from "../dto/rbac.dto";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";

import {
  AccessPermission,

} from "src/common/decorators/rbac.decorator";
import { UserAuth } from "src/common/decorators/auth.decorator";

@Controller("rbac")
@ApiTags("Permission")
@AccessPermission("all actions","write")
@UserAuth()
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post("/permission")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() permissionDto: PermissionDto) {
    return await this.permissionService.createPermission(permissionDto);
  }

  @Get("/permission")
  async find() {
    return await this.permissionService.getPermissions();
  }

  @Put("/permission/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() permissionDto: PermissionDto
  ) {
    return await this.permissionService.updatePermission(id, permissionDto);
  }

  @Delete("/permission/:id")
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.permissionService.deletePermission(id);
  }
}
