import { Injectable, NotFoundException } from "@nestjs/common";
import { AddDetailDto, UpdateDetailDto } from "../dto/detail.dto";
import { ProductService } from "./product.service";
import { InjectRepository } from "@nestjs/typeorm";
import { ProductDetailEntity } from "../entities/product-detail.entity";
import { Repository } from "typeorm";
import { NotFoundMessage, PublicMessage } from "src/common/enum/messages.enum";

@Injectable()
export class ProductDetailService {
  constructor(
    @InjectRepository(ProductDetailEntity)
    private ProductDetailRepository: Repository<ProductDetailEntity>,
    private productService: ProductService
  ) {}

  async create(detailDto: AddDetailDto) {
    const { key, productId, value } = detailDto;
    await this.productService.findOneLean(productId);
    await this.ProductDetailRepository.insert({
      key,
      value,
      productId,
    });
    return {
      message: PublicMessage.CreateProductDetail,
    };
  }

  async update(id: number, detailDto: UpdateDetailDto) {
    const { key, productId, value } = detailDto;
    const detail = await this.findOne(id);
    if (productId) {
      await this.productService.findOneLean(productId);
      detail.productId = productId;
    }
    if (key) detail.key = key;
    if (value) detail.value = value;
    await this.ProductDetailRepository.save(detail);
    return {
      message: PublicMessage.UpdateProductDetail,
    };
  }

  async findOne(id: number) {
    const detail = await this.ProductDetailRepository.findOne({
      where: { id },
    });
    if (!detail) throw new NotFoundException(NotFoundMessage.ProductDetail);
    return detail;
  }

  async find(productId: number) {
    const details = await this.ProductDetailRepository.find({
      where: { productId },
    });
    if (details.length === 0)
      throw new NotFoundException(NotFoundMessage.ProductDetail);
    return details;
  }

  async delete(id: number) {
    await this.findOne(id);
    await this.ProductDetailRepository.delete({ id });
    return {
      message: PublicMessage.DeleteProductDetail,
    };
  }
}
