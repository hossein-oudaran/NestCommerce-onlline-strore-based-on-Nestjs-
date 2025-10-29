import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Column, Entity, OneToMany } from "typeorm";
import { RolePermissionEntity } from "./role-permission.entity";

@Entity(EntityNames.Role)
export class RoleEntity extends BaseEntity {
  @Column()
  title: string;
  @Column({ nullable: true})
  slug: string;

  @OneToMany(
    () => RolePermissionEntity,
    (rolePermission) => rolePermission.role
  )
  permissions: RolePermissionEntity[];

  @OneToMany(() => UserEntity, (user) => user.role)
  users: UserEntity[];
}
