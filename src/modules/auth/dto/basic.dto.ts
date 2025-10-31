import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsEmail,
  IsMobilePhone,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MinLength,
} from "class-validator";
import { ConfirmedPassword } from "src/common/decorators/password.decorator";
import { AuthMessages } from "src/common/enum/messages.enum";

export class SignupDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  first_name: string;
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  last_name: string;
  @ApiProperty()
  @IsMobilePhone("fa-IR", {}, { message: AuthMessages.IncorrectMobileFormat })
  mobile: string;
  @ApiProperty()
  @IsString()
  @IsEmail({}, { message: AuthMessages.IncorrectEmail })
  email: string;
  @ApiProperty()
  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
    message: "Password must contain uppercase, lowercase and number",
  })
  password: string;
  @ApiProperty()
  @IsString()
  @ConfirmedPassword("password")
  confirm_password: string;
}

export class LoginDto {
  @ApiProperty()
  @IsString()
  @IsEmail({}, { message: AuthMessages.IncorrectEmail })
  email: string;
  @ApiProperty()
  @IsString()
  @Length(8, 20, { message: AuthMessages.IncorrectPassword })
  password: string;
}

export class ChangePasswordDto {
  @ApiProperty()
  @IsNotEmpty()
  currentPassword: string;

  @ApiProperty()
  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
    message: "Password must contain uppercase, lowercase and number",
  })
  newPassword: string;

  @ApiProperty()
  @IsString()
  @ConfirmedPassword("newPassword")
  confirmPassword: string;
}

export class ResetPasswordDto {
  
  @ApiProperty()
  @IsString()
  @Length(8, 20, { message: AuthMessages.IncorrectPassword })
  newPassword: string;
  @ApiProperty()
  @IsString()
  @ConfirmedPassword("newPassword")
  confirm: string;
}

export class ChangeEmailDto {
  @IsEmail()
  @IsNotEmpty()
  newEmail: string;
}
