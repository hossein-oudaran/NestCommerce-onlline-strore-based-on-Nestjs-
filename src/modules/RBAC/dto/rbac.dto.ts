import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {  IsNumberString } from "class-validator";

export class RoleDto {
  @ApiProperty()
  title: string;
  @ApiPropertyOptional()
  slug: string;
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
