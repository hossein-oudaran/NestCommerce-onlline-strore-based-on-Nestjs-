import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrderEntity } from "./entity/order.entity";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([OrderEntity])],
  providers: [OrderService],
  controllers: [OrderController],
  exports: [],
})
export class OrderModule {}
