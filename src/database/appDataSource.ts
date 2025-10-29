import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";
import { PermissionEntity } from "src/modules/RBAC/entities/permission.entity";
import { RolePermissionEntity } from "src/modules/RBAC/entities/role-permission.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { OtpEntity } from "src/modules/user/entity/otp.entity";
import { ProfileEntity } from "src/modules/user/entity/profile.entity";
import { UserAddressEntity } from "src/modules/user/entity/address.entity";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  
  logging: false,

entities: [
  "src/**/*.entity.ts",
  "dist/**/*.entity.js",
],
});
