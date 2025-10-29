import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { RoleDto } from "../dto/rbac.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { RoleEntity } from "../entities/role.entity";
import { Repository } from "typeorm";
import {
  ConflictMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { createSlug, randomId } from "src/common/utils/functions.utils";

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(RoleEntity) private roleRepository: Repository<RoleEntity>
  ) {}

  async createRole(roleDto: RoleDto) {
    let { title, slug } = roleDto;
    let slugData = slug ?? title;
    slug = createSlug(slugData);
    const isSLugExist = await this.checkRoleBySlug(slug);
    if (isSLugExist) {
      slug += `-${randomId()}`;
    }
    let role = await this.roleRepository.findOneBy({ title });
    if (role) throw new ConflictException(ConflictMessage.Role);
    role = this.roleRepository.create({ title });
    await this.roleRepository.save(role);
    return {
      message: PublicMessage.CreateRole,
    };
  }

  async getRole() {
    const roles = await this.roleRepository.find({
      relations: { permissions: { permission: true } },
    });
    if (!roles) throw new NotFoundException(NotFoundMessage.Roles);
    return { roles };
  }

  async deleteRole(id: number) {
    await this.getRoleById(id);
    await this.roleRepository.delete(id);
    return {
      message: PublicMessage.DeleteRole,
    };
  }

  async updateRole(roleDto: RoleDto, id: number) {
    const { title } = roleDto;

    let role = await this.getRoleById(id);

    if (title) role.title = title;
    await this.roleRepository.save(role);
    return {
      message: PublicMessage.UpdateRole,
    };
  }

  async getRoleById(id: number) {
    const role = await this.roleRepository.findOneBy({ id });

    if (!role) throw new NotFoundException(NotFoundMessage.Role);
    return role;
  }

  async checkRoleBySlug(slug: string) {
    const blog = await this.roleRepository.findOneBy({ slug });
    return blog;
  }
}
