import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, OneToMany } from "typeorm";
import { RolePermissionEntity } from "./role-permission.entity";

@Entity(EntityNames.Permission)
export class PermissionEntity extends BaseEntity {
  @Column()
  title: string;
  @Column({ nullable: true })
  description: string;

  @OneToMany(
    () => RolePermissionEntity,
    (rolePermission) => rolePermission.permission
  )
  roles: RolePermissionEntity[];
}
