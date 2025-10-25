import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, ManyToOne } from "typeorm";
import { RoleEntity } from "./role.entity";
import { PermissionEntity } from "./permission.entity";

@Entity(EntityNames.RolePermission)
export class RolePermissionEntity extends BaseEntity {
  @Column()
  permissionId: number;
  @Column()
  roleId: number;

  @ManyToOne(() => RoleEntity, (role) => role.permissions, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  role: RoleEntity;
  
  @ManyToOne(() => PermissionEntity, (permission) => permission.roles, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  permission: PermissionEntity;
}
