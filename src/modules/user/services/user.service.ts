import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "../entity/user.entity";
import { Repository } from "typeorm";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { UserDto } from "../dto/user.dto";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";

@Injectable()
export class userService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(RoleEntity) private roleRepository: Repository<RoleEntity>
  ) {}
  async getUserById(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: {
        profile: true,
        role: true,
      },
      select: {
        id: true,
        email: true,
        isProtected: true,
        mobile: true,
        mobile_verify: true,
        hashed_refresh_token: false,
        otpId: false,
        profile: {
          nick_name: true,
          bio: true,
          addresses: true,
          birthday: true,
          gender: true,
          created_at: true,
        },
      },
    });
    if (!user) throw new NotFoundException(NotFoundMessage.User);
    return user;
  }

  async find() {
    const users = await this.userRepository.find({
      where: {},
      relations: {
        profile: true,
        role: true,
      },
      select: {
        id: true,
        email: true,
        isProtected: true,
        mobile: true,
        mobile_verify: true,
        hashed_refresh_token: false,
        otpId: false,
        profile: {
          nick_name: true,
          bio: true,
          addresses: true,
          birthday: true,
          gender: true,
          created_at: true,
        },
      },
    });
    if (!users || users.length === 0)
      throw new NotFoundException(NotFoundMessage.Users);
    return users;
  }

  async findById(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) throw new NotFoundException(NotFoundMessage.User);
    return user;
  }

  async changeUserRole(roleId:number,userId:number) {
    const user = await this.findById(userId);
    if (user.isProtected)
      throw new BadRequestException(BadRequestMessage.CannotChangeAdmin);

    const role = await this.roleRepository.findOne({ where: { id: roleId } });
    if (!role) throw new NotFoundException(NotFoundMessage.Role);

    user.role = role;
    await this.roleRepository.save(user);

    return { message: PublicMessage.UpdateRole };
  }

  async deleteUser(userId: number) {
    const user = await this.findById(userId);
    if (user.isProtected)
      throw new BadRequestException(BadRequestMessage.CannotDeleteAdmin);

    await this.userRepository.delete(userId);
    return { message: PublicMessage.DeleteUser };
  }
}
