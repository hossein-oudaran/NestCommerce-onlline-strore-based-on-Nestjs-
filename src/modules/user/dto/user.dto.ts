import { ApiProperty, PartialType } from "@nestjs/swagger";

export class UserDto {
  @ApiProperty()
  userId: number;
  @ApiProperty()
  roleId: number;
}
export class UpdateUserDto extends PartialType(UserDto) {}
