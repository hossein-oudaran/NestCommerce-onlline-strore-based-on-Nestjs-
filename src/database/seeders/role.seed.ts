import { PermissionEntity } from "src/modules/RBAC/entities/permission.entity";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";
import { DataSource } from "typeorm";

export class RoleSeeder {
  constructor(private dataSource: DataSource) {}

  async run() {
    const roleRepo = this.dataSource.getRepository(RoleEntity);
    const permRepo = this.dataSource.getRepository(PermissionEntity);

    const permissions = [
      "product.create",
      "product.update",
      "product.delete",
      "order.manage",
      "user.manage",
    ];
    const permEntities = await permRepo.save(
      permissions.map((p) => permRepo.create({ title: p }))
    );

    const superAdmin = roleRepo.create({
      title: "SUPER_ADMIN",
      permissions: permEntities,
    });

    const user = roleRepo.create({
      title: "USER",
      permissions: permEntities.filter((p) =>
        ["product.create"].includes(p.title)
      ),
    });

    await roleRepo.save([superAdmin, user]);
    console.log("✅ Roles & Permissions seeded.");
  }
}
