import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./entity/user.entity";
import { OtpEntity } from "./entity/otp.entity";
import { UserController } from "./controllers/profile.controller";

import { UserAddressEntity } from "./entity/address.entity";
import { ProfileEntity } from "./entity/profile.entity";
import { ProfileService } from "./services/profile.service";
import { AddressService } from "./services/address.service";
import { AddressController } from "./controllers/address.controller";
import { RbacModule } from "../RBAC/rbac.module";

@Module({
  imports: [
    AuthModule,
    RbacModule,
    TypeOrmModule.forFeature([
      UserEntity,
      UserAddressEntity,
      ProfileEntity,
      OtpEntity,
    ]),
  ],
  controllers: [UserController, AddressController],
  providers: [ProfileService, AddressService],
})
export class UserModule {}
