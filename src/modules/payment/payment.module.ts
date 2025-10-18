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

@Module({
  imports: [
    ProductModule,
    DiscountModule,
    HttpApiModule,
    TypeOrmModule.forFeature([PaymentEntity,BasketEntity]),
  ],
  providers: [BasketService,PaymentService],
  controllers: [PaymentController],
  exports: [],
})
export class PaymentModule {}
