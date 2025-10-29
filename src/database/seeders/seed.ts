import { DataSource } from "typeorm";
import { RoleSeeder } from "./role.seed";
import { UserSeeder } from "./user.seed";
import { ProductSeeder } from "./product.seed";


export async function runSeed(dataSource: DataSource) {
  console.log("🌱 Starting seed...");

  await new RoleSeeder(dataSource).run();
  await new UserSeeder(dataSource).run();
  await new ProductSeeder(dataSource).run();

  console.log("✅ Seeding completed!");
}
