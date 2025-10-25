import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsNumberString } from "class-validator";

export class RoleDto {
  @ApiProperty()
  title: string;
}

export class PermissionDto {
  @ApiProperty()
  title: string;
  @ApiPropertyOptional()
  description: string;
}

export class AssignPermissionDto {
  @ApiProperty()
  @IsNumberString()
  roleId: number;
  @ApiProperty()
  @IsNumberString()
  permissionId: number;
}
