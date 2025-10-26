import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ImageEntity } from "./entity/image.entity";
import { Repository } from "typeorm";
import { CreateImageDto } from "./dto/image.dto";
import { S3Service } from "../s3/s3.service";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { ProductService } from "../product/services/product.service";
import { ProductEntity } from "../product/entities/product.entity";
import { ProductType } from "../product/enum/type.enum";
import { ProductSizeEntity } from "../product/entities/product-size.entity";
import { ProductColorEntity } from "../product/entities/product-color.entity";

@Injectable()
export class ImageService {
  constructor(
    @InjectRepository(ImageEntity)
    private imageRepository: Repository<ImageEntity>,
    private s3Service: S3Service,
    private productService: ProductService,
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
    @InjectRepository(ProductSizeEntity)
    private productSizeRepository: Repository<ProductSizeEntity>,
    @InjectRepository(ProductColorEntity)
    private productColorRepository: Repository<ProductColorEntity>
  ) {}

  async uploadImage(file: Express.Multer.File, imageDto: CreateImageDto) {
    const { Location, Key } = await this.s3Service.uploadFile(file, "product");
    const { productId, alt, colorId, sizeId } = imageDto;

    const product = await this.productRepository.findOne({
      where: { id: productId },
    });
    if (!product) throw new NotFoundException(NotFoundMessage.Product);

    switch (product.type) {
      case ProductType.Coloring:
        if (!colorId)
          throw new BadRequestException(
            BadRequestMessage.InvalidColorSelection
          );
        if (sizeId)
          throw new BadRequestException(
            BadRequestMessage.InvalidColorSelection
          );
        const color = await this.productColorRepository.findOne({
          where: { id: colorId, productId },
        });
        if (!color) throw new NotFoundException(NotFoundMessage.ProductColor);
        break;
      case ProductType.Sizing:
        if (!sizeId)
          throw new BadRequestException(BadRequestMessage.InvalidSizeSelection);
        if (colorId)
          throw new BadRequestException(BadRequestMessage.InvalidSizeSelection);
        const size = await this.productSizeRepository.findOne({
          where: { id: sizeId, productId },
        });
        if (!size) throw new NotFoundException(NotFoundMessage.ProductSize);
        break;
      case ProductType.Single:
        if (productId || sizeId)
          throw new BadRequestException(
            BadRequestMessage.InvalidVariantAttributesException
          );
        break;
    }

    let image = this.imageRepository.create({
      productId,
      name: file.originalname,
      alt: alt || file.originalname,
      colorId: colorId ?? null,
      sizeId: sizeId ?? null,

      key: Key,
      location: Location,
    });
    image = await this.imageRepository.save(image);
    return {
      message: PublicMessage.UploadImage,
    };
  }

  async deleteImage(id: number) {
    const image = await this.imageRepository.findOneBy({ id });
    if (!image) throw new NotFoundException(NotFoundMessage.Image);
    await this.s3Service.deleteFile(image.key);
    await this.imageRepository.delete(id);
    return {
      message: PublicMessage.DeleteImage,
    };
  }

  async getImageByProductId(productId: number) {
    await this.productService.findOneLean(productId);
    const image = await this.imageRepository.find({ where: { productId } });

    if (!image || (image && image.length === 0))
      throw new NotFoundException(NotFoundMessage.Image);
    return { image };
  }
}
