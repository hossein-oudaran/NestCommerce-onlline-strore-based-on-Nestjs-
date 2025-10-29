import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { join } from "path";
import { TypeormConfig } from "./config/typeorm.config";
import { ProductModule } from "./modules/product/product.module";
import { DiscountModule } from "./modules/discount/discount.module";
import { BasketModule } from "./modules/basket/basket.module";
import { PaymentModule } from "./modules/payment/payment.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UserModule } from "./modules/user/user.module";
import { RbacModule } from "./modules/RBAC/rbac.module";
import { ImageModule } from "./modules/image/image.module";
import { ChatModule } from "./modules/chat/chat.module";
import { OrderModule } from "./modules/order/order.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: join(process.cwd(), ".env"),
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(TypeormConfig()),
    AuthModule,
    ProductModule,
    DiscountModule,
    BasketModule,
    PaymentModule,
    UserModule,
    RbacModule,
    ImageModule,
    ChatModule,
    OrderModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
