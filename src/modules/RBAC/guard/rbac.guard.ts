import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  UnauthorizedException,
} from "@nestjs/common";
import { Request } from "express";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PermissionEntity } from "src/modules/RBAC/entities/permission.entity";
import { RolePermissionEntity } from "src/modules/RBAC/entities/role-permission.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Reflector } from "@nestjs/core";
import { AuthMessages, NotFoundMessage } from "src/common/enum/messages.enum";

@Injectable()
export class RoleGuard implements CanActivate {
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

    const requiredPermissions: string[] = this.reflector.getAllAndOverride<
      string[]
    >("permissions", [context.getHandler(), context.getClass()]);

    if (!requiredPermissions || requiredPermissions.length === 0) return true;

    for (const title of requiredPermissions) {
      const permission = await this.permissionRepository.findOne({
        where: { title },
      });
      if (!permission)
        throw new ForbiddenException(`Permission ${title} not found`);

      const rolePerm = await this.rolePermissionRepository.findOne({
        where: { roleId: user.roleId, permissionId: permission.id },
      });
      if (!rolePerm)
        throw new ForbiddenException(`You don't have access to this action`);
    }

    return true;
  }
}
