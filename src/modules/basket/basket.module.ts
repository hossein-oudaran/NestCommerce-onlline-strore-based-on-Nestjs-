import { Module } from "@nestjs/common";
import { ProductModule } from "../product/product.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BasketEntity } from "./entity/basket.entity";
import { BasketController } from "./basket.controller";
import { BasketService } from "./basket.service";
import { DiscountModule } from "../discount/discount.module";
import { AuthModule } from "../auth/auth.module";
import { RbacModule } from "../RBAC/rbac.module";

@Module({
  imports: [
    RbacModule,
    AuthModule,
    ProductModule,
    DiscountModule,
    TypeOrmModule.forFeature([BasketEntity]),
  ],
  controllers: [BasketController],
  providers: [BasketService],
  exports: [BasketService],
})
export class BasketModule {}
