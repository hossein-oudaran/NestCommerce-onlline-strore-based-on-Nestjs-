import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AssignPermissionDto } from "../dto/rbac.dto";
import { RoleService } from "./role.service";
import {
  BadRequestMessage,
  ConflictMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { PermissionService } from "./permission.service";
import { InjectRepository } from "@nestjs/typeorm";
import { RolePermissionEntity } from "../entities/role-permission.entity";
import { Repository } from "typeorm";
import { RoleEntity } from "../entities/role.entity";

@Injectable()
export class RbacService {
  constructor(
    private roleService: RoleService,
    private permissionService: PermissionService,
    @InjectRepository(RolePermissionEntity)
    private rolePermissionRepository: Repository<RolePermissionEntity>,
    @InjectRepository(RoleEntity) private roleRepository: Repository<RoleEntity>
  ) {}
  async assignRoleToPermission(assignDto: AssignPermissionDto) {
    const { permissionId, roleId } = assignDto;
    if (!roleId) throw new BadRequestException(NotFoundMessage.Role);
    await this.roleService.getRoleById(roleId);
    if (!permissionId)
      throw new BadRequestException(NotFoundMessage.Permission);

    await this.permissionService.checkExistPermissionById(permissionId);

    const exist = await this.rolePermissionRepository.findOne({
      where: { roleId, permissionId },
    });
    if (exist) throw new BadRequestException(ConflictMessage.AlreadyAssigned);
    const relation = this.rolePermissionRepository.create({
      permissionId,
      roleId,
    });
    await this.rolePermissionRepository.save(relation);
    return {
      message: PublicMessage.PermissionAssigned,
    };
  }

  async removePermissionFromRole(assignDto: AssignPermissionDto) {
    const { permissionId, roleId } = assignDto;
    if (!roleId || !permissionId)
      throw new BadRequestException(NotFoundMessage.RoleOrPermission);
    const relation = await this.rolePermissionRepository.findOne({
      where: { roleId, permissionId },
    });
    if (!relation)
      throw new BadRequestException(
        BadRequestMessage.PermissionNotAssignedToRole
      );
    await this.rolePermissionRepository.delete({ id: relation.id });
    return {
      message: PublicMessage.DeletePermission,
    };
  }

  async getRolePermissions(roleId: number) {
    const role = await this.roleRepository.findOne({
      where: {
        id: roleId,
      },
      relations: { permissions: { permission: true } },
    });
    if (!role) throw new NotFoundException(NotFoundMessage.Role);
    const permissions = role.permissions.map((rp) => rp.permission);

    return {
      role: role.title,
      permissions,
    };
  }
}
