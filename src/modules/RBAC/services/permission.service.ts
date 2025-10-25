import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PermissionDto } from "../dto/rbac.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { PermissionEntity } from "../entities/permission.entity";
import { Repository } from "typeorm";
import {
  ConflictMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(PermissionEntity)
    private permissionRepository: Repository<PermissionEntity>
  ) {}

  async createPermission(permissionDto: PermissionDto) {
    const { title, description } = permissionDto;
    let permission = await this.permissionRepository.findOneBy({ title });
    if (permission) throw new ConflictException(ConflictMessage.Permission);
    permission = this.permissionRepository.create({
      title,
      description,
    });
    await this.permissionRepository.save(permission);
    return {
      message: PublicMessage.CreatePermission,
    };
  }

  async getPermissions() {
    const permissions = await this.permissionRepository.find({
      relations: { roles: true },
    });
    if (permissions.length === 0)
      throw new NotFoundException(NotFoundMessage.Permissions);
    return {
      permissions,
    };
  }

  async deletePermission(id: number) {
    await this.checkExistPermissionById(id);
    await this.permissionRepository.delete(id);
    return {
      message: PublicMessage.DeletePermission,
    };
  }

  async updatePermission(id: number, permissionDto: PermissionDto) {
    const { description, title } = permissionDto;
    const permission = await this.checkExistPermissionById(id);
    if (title) permission.title = title;
    if (description) permission.description = description;
    await this.permissionRepository.save(permission);
    return {
      message: PublicMessage.UpdatePermission,
    };
  }

  async checkExistPermissionById(id: number) {
    const permission = await this.permissionRepository.findOneBy({ id });
    if (!permission) throw new NotFoundException(NotFoundMessage.Permission);
    return permission;
  }
}
