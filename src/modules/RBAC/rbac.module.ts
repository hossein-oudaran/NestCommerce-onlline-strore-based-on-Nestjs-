import { forwardRef, Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoleEntity } from "./entities/role.entity";
import { PermissionEntity } from "./entities/permission.entity";
import { RolePermissionEntity } from "./entities/role-permission.entity";
import { RoleController } from "./controllers/role.controller";
import { RoleService } from "./services/role.service";
import { PermissionController } from "./controllers/permission.controller";
import { PermissionService } from "./services/permission.service";
import { RoleGuard } from "./guard/rbac.guard";

@Module({
  imports: [
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([
      RoleEntity,
      PermissionEntity,
      RolePermissionEntity,
    ]),
  ],
  controllers: [RoleController, PermissionController],
  providers: [RoleService, PermissionService,RoleGuard],
  exports: [RoleGuard,TypeOrmModule],
})
export class RbacModule {}
