import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscountEntity } from "./entity/discount.entity";
import { DiscountController } from "./discount.controller";
import { DiscountService } from "./discount.service";
import { ProductService } from "../product/services/product.service";
import { ProductModule } from "../product/product.module";

@Module({
  imports: [ProductModule,TypeOrmModule.forFeature([DiscountEntity])],
  controllers: [DiscountController],
  providers: [DiscountService, ProductService],
  exports: [DiscountService,TypeOrmModule],
})
export class DiscountModule {}
