import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { join } from "path";
import { TypeormConfig } from "./config/typeorm.config";
import { ProductModule } from "./modules/product/product.module";
import { DiscountModule } from "./modules/discount/discount.module";
import { BasketModule } from "./modules/basket/basket.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: join(process.cwd(), ".env"),
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(TypeormConfig()),
    ProductModule,
    DiscountModule,
    BasketModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
