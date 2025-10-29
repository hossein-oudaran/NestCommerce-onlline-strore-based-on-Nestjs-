import { DataSource } from "typeorm";
import * as bcrypt from "bcrypt";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";

export class UserSeeder {
  constructor(private dataSource: DataSource) {}

  async run() {
    const userRepo = this.dataSource.getRepository(UserEntity);
    const roleRepo = this.dataSource.getRepository(RoleEntity);

    const superAdminRole = await roleRepo.findOne({
      where: { title: "SUPER_ADMIN" },
    });

    if (!superAdminRole) {
      throw new Error(" SUPER_ADMIN role not found. Please seed roles first!");
    }

    const existingAdmin = await userRepo.findOne({
      where: { email: "admin@site.com" },
    });
    if (existingAdmin) {
      console.log("🛑 Admin already exists");
      return;
    }

    const admin = userRepo.create({
      email: "admin@site.com",
      password: await bcrypt.hash("Admin@1234", 10),
      role: superAdminRole,
      isProtected: true,
    });

    await userRepo.save(admin);
    console.log("✅ Super Admin created successfully.");
  }
}
