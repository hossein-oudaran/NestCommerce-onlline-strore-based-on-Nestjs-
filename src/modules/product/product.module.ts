import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductDetailEntity } from "./entities/product-detail.entity";
import { ProductSizeEntity } from "./entities/product-size.entity";
import { ProductColorEntity } from "./entities/product-color.entity";
import { ProductEntity } from "./entities/product.entity";
import { ProductController } from "./controllers/product.controller";
import { ProductService } from "./services/product.service";
import { ProductDetailService } from "./services/product-detail.service";
import { ProductDetailController } from "./controllers/product-detail.controller";
import { ProductSizeService } from "./services/product-size.service";
import { ProductSizeController } from "./controllers/product-size.controller";
import { ProductColorController } from "./controllers/product-color.controller";
import { ProductColorService } from "./services/product-color.service";
import { RbacModule } from "../RBAC/rbac.module";
import { AuthModule } from "../auth/auth.module";

@Module({
  imports: [
    RbacModule,
    AuthModule,
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductColorEntity,
      ProductDetailEntity,
      ProductSizeEntity,
    ]),
  ],
  controllers: [
    ProductController,
    ProductDetailController,
    ProductSizeController,
    ProductColorController,
  ],
  providers: [
    ProductService,
    ProductDetailService,
    ProductSizeService,
    ProductSizeService,
    ProductColorService,
  ],
  exports: [
    ProductService,
    ProductDetailService,
    ProductSizeService,
    ProductSizeService,
    ProductColorService,
    TypeOrmModule,
  ],
})
export class ProductModule {}
