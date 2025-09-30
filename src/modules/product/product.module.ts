import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductDetailEntity } from "./entities/product-detail.entity";
import { ProductSizeEntity } from "./entities/product-size.entity";
import { ProductColorEntity } from "./entities/product-color.entity";
import { ProductEntity } from "./entities/product.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductColorEntity,
      ProductDetailEntity,
      ProductSizeEntity,
    ]),
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class ProductModule {}
