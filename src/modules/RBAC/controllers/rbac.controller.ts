import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { RbacService } from "../services/rbac.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { AssignPermissionDto } from "../dto/rbac.dto";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("rbac")
@ApiTags("assign")
@AccessPermission("all_actions")
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @Post("/assign")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async assignRoleToPermission(@Body() assignDto: AssignPermissionDto) {
    return await this.rbacService.assignRoleToPermission(assignDto);
  }

  @Delete("/remove")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async removePermissionFromRole(@Body() assignDto: AssignPermissionDto) {
    return await this.rbacService.removePermissionFromRole(assignDto);
  }

  @Get("/role/:roleId")
  getRolePermissions(@Param("roleId", ParseIntPipe) roleId: number) {
    return this.rbacService.getRolePermissions(roleId);
  }
}
