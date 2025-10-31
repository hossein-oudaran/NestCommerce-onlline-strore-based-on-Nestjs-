import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrderEntity } from "./entity/order.entity";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";
import { RbacModule } from "../RBAC/rbac.module";

@Module({
  imports: [AuthModule,RbacModule, TypeOrmModule.forFeature([OrderEntity])],
  providers: [OrderService],
  controllers: [OrderController],
  exports: [],
})
export class OrderModule {}
