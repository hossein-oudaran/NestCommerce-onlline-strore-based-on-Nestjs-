import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  UnauthorizedException,
  Type,
} from "@nestjs/common";
import { Request } from "express";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PermissionEntity } from "src/modules/RBAC/entities/permission.entity";
import { RolePermissionEntity } from "src/modules/RBAC/entities/role-permission.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Reflector } from "@nestjs/core";
import { AuthMessages } from "src/common/enum/messages.enum";

export function RoleGuardWithPermissions(
  ...permissions: string[]
): Type<CanActivate> {
  @Injectable()
  class RoleGuardDynamic implements CanActivate {
    constructor(
      @InjectRepository(PermissionEntity)
      private permissionRepository: Repository<PermissionEntity>,
      @InjectRepository(RolePermissionEntity)
      private rolePermissionRepository: Repository<RolePermissionEntity>,
      private reflector: Reflector
    ) {}

    async canActivate(context: ExecutionContext) {
      const request: Request = context.switchToHttp().getRequest();
      const user: UserEntity = request.user;

      if (!user) throw new UnauthorizedException(AuthMessages.PleaseLogin);
      if (!user.roleId)
        throw new ForbiddenException(AuthMessages.RoleNotAssigned);

      if (!permissions || permissions.length === 0) return true;

      let hasAccess = false;

      for (const title of permissions) {
        const permission = await this.permissionRepository.findOne({
          where: { title },
        });
        if (!permission) continue;

        const rolePerm = await this.rolePermissionRepository.findOne({
          where: { roleId: user.roleId, permissionId: permission.id },
        });
        if (rolePerm) {
          hasAccess = true;
          break;
        }
      }

      if (!hasAccess) throw new ForbiddenException(AuthMessages.DoNotAccess);

      return true;
    }
  }

  return RoleGuardDynamic;
}
