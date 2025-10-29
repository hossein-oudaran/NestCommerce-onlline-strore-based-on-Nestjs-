// src/database/seeders/index.ts
import { DataSource } from "typeorm";

import { RolePermissionSeeder } from "./role-permission.seeders";
import { UserSeeder } from "./user.seed";
import { AppDataSource } from "../appDataSource";
import { ProductSeeder } from "./product.seed";

async function runSeeders() {
  const dataSource: DataSource = AppDataSource;

  await dataSource.initialize();

  const rolePermissionSeeder = new RolePermissionSeeder(dataSource);
  await rolePermissionSeeder.run();

  const userSeeder = new UserSeeder(dataSource);
  await userSeeder.run();

  const productSeeder = new ProductSeeder(dataSource);
  await productSeeder.run();

  console.log("✅ All seeders completed successfully");
  await dataSource.destroy();
}

runSeeders().catch((err) => console.error(err));
