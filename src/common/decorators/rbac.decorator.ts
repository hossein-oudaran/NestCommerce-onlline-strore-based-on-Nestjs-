import { applyDecorators, SetMetadata, UseGuards } from "@nestjs/common";
import { RoleGuardWithPermissions } from "src/modules/RBAC/guard/rbac.guard";

export const PERMISSIONS_KEY = "permissions";

export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

export function AccessPermission(...permissions: string[]) {
  return applyDecorators(UseGuards(RoleGuardWithPermissions(...permissions)));
}
