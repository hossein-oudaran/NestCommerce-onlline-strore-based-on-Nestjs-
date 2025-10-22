import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsOptional, Length } from "class-validator";
import { Gender } from "../enum/gender.enum";

export class CreateProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @Length(3, 100)
  nick_name: string;
  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @Length(10, 200)
  bio: string;
  @ApiPropertyOptional({ nullable: true, enum: Gender })
  @IsOptional()
  gender: string;
  @ApiPropertyOptional({ nullable: true, example: "2024-08-17T05:46:56.602Z" })
  birthday: Date;
}

export class UpdateProfileDto extends PartialType(CreateProfileDto) {}
