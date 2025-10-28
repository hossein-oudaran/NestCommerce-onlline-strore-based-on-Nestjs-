import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";

export class UserAddressDto {
  @ApiPropertyOptional()
  title: string;
  @ApiProperty()
  province: string;
  @ApiProperty()
  city: string;
  @ApiProperty()
  address: string;
  @ApiProperty({ default: false })
  isDefault: boolean;
  @ApiPropertyOptional()
  postal_code: string;
}

export class UpdateAddressDto extends PartialType(UserAddressDto) {}
