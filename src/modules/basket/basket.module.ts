import { Module } from "@nestjs/common";
import { ProductModule } from "../product/product.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BasketEntity } from "./entity/basket.entity";
import { BasketController } from "./basket.controller";
import { BasketService } from "./basket.service";

@Module({
  imports: [ProductModule,TypeOrmModule.forFeature([BasketEntity])],
  controllers: [BasketController],
  providers: [BasketService],
  exports: [],
})
export class BasketModule {}
