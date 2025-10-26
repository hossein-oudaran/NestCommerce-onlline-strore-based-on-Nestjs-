import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AddColorDto, UpdateColorDto } from "../dto/color.dto";
import { DataSource, Repository } from "typeorm";
import { ProductEntity } from "../entities/product.entity";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { ProductColorEntity } from "../entities/product-color.entity";
import { toBoolean } from "src/common/utils/functions.utils";
import { ProductType } from "../enum/type.enum";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class ProductColorService {
  constructor(
    private datasource: DataSource,
    @InjectRepository(ProductColorEntity)
    private ProductColorRepository: Repository<ProductColorEntity>
  ) {}

  async create(sizeDto: AddColorDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const {
        active_discount,
        count,
        discount,
        price,
        productId,
        color_code,
        color_name,
      } = sizeDto;
      let product = await queryRunner.manager.findOneBy(ProductEntity, {
        id: productId,
      });
      if (!product) throw new NotFoundException(NotFoundMessage.Product);
      if (product.type !== ProductType.Coloring)
        throw new BadRequestException(BadRequestMessage.InvalidType);
      await queryRunner.manager.insert(ProductColorEntity, {
        color_code,
        color_name,
        price,
        discount,
        count,
        active_discount: toBoolean(active_discount),
        productId,
      });
      if (!isNaN(parseInt(count.toString())) && +count > 0) {
        product.count =
          parseInt(product.count.toString()) + parseInt(count.toString());
        await queryRunner.manager.save(ProductEntity, product);
      }
      await queryRunner.commitTransaction();
      await queryRunner.release();
      return {
        message: PublicMessage.CreateProductColor,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }

  async update(id: number, updateColorDto: UpdateColorDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const {
        active_discount,
        count,
        discount,
        price,
        productId,
        color_code,
        color_name,
      } = updateColorDto;
      let product = await queryRunner.manager.findOneBy(ProductEntity, {
        id: productId,
      });
      if (!product) throw new NotFoundException(NotFoundMessage.Product);
      let productColor = await queryRunner.manager.findOneBy(
        ProductColorEntity,
        {
          id,
        }
      );
      if (!productColor)
        throw new NotFoundException(NotFoundMessage.ProductColor);
      if (color_code) productColor.color_code = color_code;
      if (color_name) productColor.color_name = color_name;
      if (active_discount !== undefined) {
        productColor.active_discount = toBoolean(active_discount);
      }

      if (discount) productColor.discount = discount;
      if (price) productColor.price = price;
      let previousCount = productColor.count;
      if (count && !isNaN(parseInt(count.toString())) && +count > 0) {
        product.count =
          parseInt(product.count.toString()) -
          parseInt(previousCount.toString());
        product.count =
          parseInt(product.count.toString()) + parseInt(count.toString());
        productColor.count = count;
        await queryRunner.manager.save(ProductEntity, product);
      }
      await queryRunner.manager.save(ProductColorEntity, productColor);
      await queryRunner.commitTransaction();
      await queryRunner.release();
      return {
        message: PublicMessage.UpdateProductColor,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }

  async find(productId: number) {
    const productColors = await this.ProductColorRepository.find({
      where: { productId },
      relations: { images: true },
      select: {
        images: {
          alt: true,
          location: true,
          name: true,
        },
      },
    });
    if (!productColors)
      throw new NotFoundException(NotFoundMessage.ProductColors);
    return productColors;
  }

  async findOne(id: number) {
    const productColor = await this.ProductColorRepository.findOne({
      where: { id },
      relations: { images: true },
      select: {
        images: {
          alt: true,
          location: true,
          name: true,
        },
      },
    });
    if (!productColor)
      throw new NotFoundException(NotFoundMessage.ProductColor);
    return productColor;
  }

  async delete(id: number) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const productColor = await this.findOne(id);
      if (productColor.count && productColor.count > 0) {
        const product = await queryRunner.manager.findOneBy(ProductEntity, {
          id: productColor.productId,
        });
        if (product) {
          product.count =
            parseInt(product.count.toString()) -
            parseInt(productColor.count.toString());
          await queryRunner.manager.save(ProductEntity, product);
        } else {
          throw new NotFoundException(NotFoundMessage.Product);
        }
      }
      await queryRunner.manager.delete(ProductColorEntity, { id });
      await queryRunner.commitTransaction();
      await queryRunner.release();

      return {
        message: PublicMessage.DeleteProductColor,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }
}
