import { forwardRef, Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoleEntity } from "./entities/role.entity";
import { PermissionEntity } from "./entities/permission.entity";
import { RoleController } from "./controllers/role.controller";
import { RoleService } from "./services/role.service";
import { PermissionController } from "./controllers/permission.controller";
import { PermissionService } from "./services/permission.service";
import { RbacController } from "./controllers/rbac.controller";
import { RbacService } from "./services/rbac.service";
import { RolePermissionEntity } from "./entities/role-permission.entity";

@Module({
  imports: [
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([
      RoleEntity,
      PermissionEntity,
      RolePermissionEntity,
    ]),
  ],
  controllers: [RoleController, PermissionController, RbacController],
  providers: [RoleService, PermissionService, RbacService],
  exports: [TypeOrmModule],
})
export class RbacModule {}
