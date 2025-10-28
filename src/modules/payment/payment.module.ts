import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PaymentEntity } from "./entity/payment.entity";
import { PaymentService } from "./payment.service";
import { PaymentController } from "./payment.controller";
import { ProductModule } from "../product/product.module";
import { DiscountModule } from "../discount/discount.module";
import { HttpApiModule } from "../http/http.module";
import { BasketService } from "../basket/basket.service";
import { BasketEntity } from "../basket/entity/basket.entity";
import { AuthModule } from "../auth/auth.module";
import { OrderEntity } from "../order/entity/order.entity";
import { UserAddressEntity } from "../user/entity/address.entity";
import { OrderItemsEntity } from "../order/entity/order-items.entity";

@Module({
  imports: [
    AuthModule,
    ProductModule,
    DiscountModule,
    HttpApiModule,
    TypeOrmModule.forFeature([PaymentEntity, BasketEntity, OrderEntity,UserAddressEntity,OrderItemsEntity]),
  ],
  providers: [BasketService, PaymentService],
  controllers: [PaymentController],
  exports: [],
})
export class PaymentModule {}
