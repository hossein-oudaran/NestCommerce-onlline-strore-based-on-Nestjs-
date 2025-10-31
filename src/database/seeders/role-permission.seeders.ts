import { PermissionEntity } from "src/modules/RBAC/entities/permission.entity";
import { RolePermissionEntity } from "src/modules/RBAC/entities/role-permission.entity";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";
import { DataSource } from "typeorm";

export class RolePermissionSeeder {
  constructor(private dataSource: DataSource) {}

  async run() {
    const roleRepo = this.dataSource.getRepository(RoleEntity);
    const permissionRepo = this.dataSource.getRepository(PermissionEntity);
    const rolePermissionRepo =
      this.dataSource.getRepository(RolePermissionEntity);

    const rolesData = [
      { title: "SUPER_ADMIN", description: "Full access" },
      { title: "USER", description: "Normal user" },
    ];

    const roles: RoleEntity[] = [];
    for (const roleData of rolesData) {
      let role = await roleRepo.findOne({ where: { title: roleData.title } });
      if (!role) {
        role = roleRepo.create(roleData);
        await roleRepo.save(role);
        console.log(`✅ Role ${role.title} created`);
      }
      roles.push(role);
    }

    const permissionsData = [
      { title: "all_actions", description: "All system actions" },
      { title: "read_products", description: "Can read products" },
      { title: "write_products", description: "Can write products" },
    ];

    const permissions: PermissionEntity[] = [];
    for (const permData of permissionsData) {
      let perm = await permissionRepo.findOne({
        where: { title: permData.title },
      });
      if (!perm) {
        perm = permissionRepo.create(permData);
        await permissionRepo.save(perm);
        console.log(`✅ Permission ${perm.title} created`);
      }
      permissions.push(perm);
    }

    for (const role of roles) {
      let allowedPermissions: PermissionEntity[] = [];

      if (role.title === "SUPER_ADMIN") {
        allowedPermissions = permissions;
      }

      if (role.title === "USER") {
        allowedPermissions = permissions.filter((p) =>
          ["read_products"].includes(p.title)
        );
      }

      for (const perm of allowedPermissions) {
        const exists = await rolePermissionRepo.findOne({
          where: { role: { id: role.id }, permission: { id: perm.id } },
        });
        if (!exists) {
          const rp = rolePermissionRepo.create({ role, permission: perm });
          await rolePermissionRepo.save(rp);
        }
      }
    }

    console.log("✅ Roles & Permissions linked successfully");
  }
}
