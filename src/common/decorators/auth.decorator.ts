import { applyDecorators, UseGuards } from "@nestjs/common";
import { ApiBearerAuth } from "@nestjs/swagger";
import { AuthGuard } from "src/modules/auth/guard/auth.guard";
import { Permissions } from "./rbac.decorator";
import { RoleGuard } from "src/modules/RBAC/guard/rbac.guard";

export function UserAuth(...requiredPermissions: string[]) {
  return applyDecorators(
    ApiBearerAuth("Authorization"),
    UseGuards(AuthGuard, RoleGuard),
    Permissions(...requiredPermissions)
  );
}
