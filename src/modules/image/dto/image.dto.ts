import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsNumberString } from "class-validator";

export class CreateImageDto {
  @ApiPropertyOptional()
  @ApiProperty()
  @IsNumberString()
  productId: number;
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumberString()
  colorId?: number;
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumberString()
  userId?: number;
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumberString()
  sizeId?: number;
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  alt?: string;
  @ApiProperty({ type: "string", format: "binary" })
  image: any;
}
