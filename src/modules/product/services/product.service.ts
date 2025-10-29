import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateProductDto, UpdateProductDto } from "../dto/product.dto";
import { DeepPartial, Repository } from "typeorm";
import { ProductEntity } from "../entities/product.entity";
import { ProductType } from "../enum/type.enum";
import { InjectRepository } from "@nestjs/typeorm";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { createSlug, randomId, toBoolean } from "src/common/utils/functions.utils";

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>
  ) {}

  async create(productDto: CreateProductDto) {
    let {
      title,
      slug,
      content,
      code,
      type,
      count,
      active_discount,
      discount,
      price,
    } = productDto;
    let slugData = slug ?? title;
    slug = createSlug(slugData);
    const isSLugExist = await this.checkProductBySlug(slug);
    if (isSLugExist) {
      slug += `-${randomId()}`;
    }
    const productObject: DeepPartial<ProductEntity> = {
      title,
      slug,
      content,
      code,
      discount,
      active_discount: toBoolean(active_discount),
    };

    if (type === ProductType.Single) {
      Object.assign(productObject, { type, count, price });
    } else if (
      [ProductType.Coloring, ProductType.Sizing].includes(type as any)
    ) {
      productObject.type = type;
    } else throw new BadRequestException(BadRequestMessage.InvalidType);

    await this.productRepository.save(productObject);
    return {
      message: PublicMessage.CreateProduct,
    };
  }

  async find() {
    const products = await this.productRepository.find({
      where: {},
      relations: { colors: true, sizes: true, details: true, images: true },
      select: {
        details: {
          key: true,
          value: true,
        },
        images: {
          alt: true,
          location: true,
          name: true,
        },
      },
    });
    return products;
  }

  async findOne(id: number) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: { colors: true, sizes: true, details: true, images: true },
      select: {
        images: {
          alt: true,
          location: true,
          name: true,
        },
      },
    });
    if (!product) throw new NotFoundException(NotFoundMessage.Product);
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const {
      active_discount,
      code,
      content,
      count,
      discount,
      price,
      slug,
      title,
      type,
    } = updateProductDto;
    const product = await this.findOneLean(id);
    if (title) product.title = title;
    if (slug) product.slug = slug;
    if (discount) product.discount = discount;
    if (content) product.content = content;
    if (code) product.code = code;
    if (active_discount) product.active_discount = toBoolean(active_discount);

    if (type === ProductType.Single) {
      Object.assign(product, { price, count });
    }

    await this.productRepository.save(product);
    return {
      message: PublicMessage.UpdateProduct,
    };
  }

  async delete(id: number) {
    await this.findOneLean(id);
    await this.productRepository.delete(id);
    return {
      message: PublicMessage.DeleteProduct,
    };
  }

  async findOneLean(id: number) {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) throw new NotFoundException(NotFoundMessage.Product);
    return product;
  }

  async checkProductBySlug(slug: string) {
    const blog = await this.productRepository.findOneBy({ slug });
    return blog;
  }
}
