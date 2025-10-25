import { forwardRef, Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "../user/entity/user.entity";
import { OtpEntity } from "../user/entity/otp.entity";
import { AuthController } from "./auth.controller";
import { JwtService } from "@nestjs/jwt";
import { RbacModule } from "../RBAC/rbac.module";

@Module({
  imports: [  forwardRef(() => RbacModule),TypeOrmModule.forFeature([UserEntity, OtpEntity])],
  controllers: [AuthController],
  providers: [AuthService, JwtService],
  exports: [AuthService, JwtService, TypeOrmModule],
})
export class AuthModule {}
