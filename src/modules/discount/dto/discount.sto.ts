import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { DiscountType } from "../enum/type.enum";
import { IsDateString, IsOptional } from "class-validator";

export class CreateDiscountDto {
  @ApiProperty()
  code: string;
  @ApiPropertyOptional()
  percent: number;
  @ApiPropertyOptional()
  amount: number;
  @ApiPropertyOptional()
  limit: number;
  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString({}, { message: "expires_in must be a valid ISO date string." })
  expires_in: string;

  @ApiPropertyOptional()
  productId: number;
  @ApiPropertyOptional({ enum: DiscountType })
  type: string;
}
export class UpdateDiscountDto extends PartialType(CreateDiscountDto) {}
