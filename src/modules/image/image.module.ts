import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RbacModule } from "../RBAC/rbac.module";
import { AuthModule } from "../auth/auth.module";
import { ImageController } from "./image.controller";
import { ImageService } from "./image.service";
import { ImageEntity } from "./entity/image.entity";
import { S3Service } from "../s3/s3.service";
import { ProductModule } from "../product/product.module";

@Module({
  imports: [
    RbacModule,
    AuthModule,
    ProductModule,
    TypeOrmModule.forFeature([ImageEntity]),
  ],
  controllers: [ImageController],
  providers: [ImageService, S3Service],
  exports: [],
})
export class ImageModule {}
