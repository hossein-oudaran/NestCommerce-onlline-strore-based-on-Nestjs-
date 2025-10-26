import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AddSizeDto, UpdateSizeDto } from "../dto/size.dto";
import { DataSource, Repository } from "typeorm";
import { ProductEntity } from "../entities/product.entity";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { ProductSizeEntity } from "../entities/product-size.entity";
import { toBoolean } from "src/common/utils/functions.utils";
import { ProductType } from "../enum/type.enum";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class ProductSizeService {
  constructor(
    private datasource: DataSource,
    @InjectRepository(ProductSizeEntity)
    private ProductSizeRepository: Repository<ProductSizeEntity>
  ) {}

  async create(sizeDto: AddSizeDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const { active_discount, count, discount, price, productId, size } =
        sizeDto;
      let product = await queryRunner.manager.findOneBy(ProductEntity, {
        id: productId,
      });
      if (!product) throw new NotFoundException(NotFoundMessage.Product);
      if (product.type !== ProductType.Sizing)
        throw new BadRequestException(BadRequestMessage.InvalidType);
      await queryRunner.manager.insert(ProductSizeEntity, {
        size,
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
        message: PublicMessage.CreateProductSize,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }

  async update(id: number, updateSizeDto: UpdateSizeDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const { active_discount, count, discount, price, productId, size } =
        updateSizeDto;
      let product = await queryRunner.manager.findOneBy(ProductEntity, {
        id: productId,
      });
      if (!product) throw new NotFoundException(NotFoundMessage.Product);
      let productSize = await queryRunner.manager.findOneBy(ProductSizeEntity, {
        id,
      });
      if (!productSize)
        throw new NotFoundException(NotFoundMessage.ProductSize);
      if (size) productSize.size = size;
      if (active_discount !== undefined) {
        productSize.active_discount = toBoolean(active_discount);
      }

      if (discount) productSize.discount = discount;
      if (price) productSize.price = price;
      let previousCount = productSize.count;
      if (count && !isNaN(parseInt(count.toString())) && +count > 0) {
        product.count =
          parseInt(product.count.toString()) -
          parseInt(previousCount.toString());
        product.count =
          parseInt(product.count.toString()) + parseInt(count.toString());
        productSize.count = count;
        await queryRunner.manager.save(ProductEntity, product);
      }
      await queryRunner.manager.save(ProductSizeEntity, productSize);
      await queryRunner.commitTransaction();
      await queryRunner.release();
      return {
        message: PublicMessage.UpdateProductSize,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }

  async find(productId: number) {
    const productSizes = await this.ProductSizeRepository.find({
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
    if (!productSizes)
      throw new NotFoundException(NotFoundMessage.ProductSizes);
    return productSizes;
  }

  async findOne(id: number) {
    const productSize = await this.ProductSizeRepository.findOne({
      where: { id },relations:{images:true},select:{
         images: {
       alt:true,
       location:true,
       name:true,
       
        },
      }
    });
    if (!productSize) throw new NotFoundException(NotFoundMessage.ProductSize);
    return productSize;
  }

  async delete(id: number) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    try {
      await queryRunner.startTransaction();
      const productSize = await this.findOne(id);
      if (productSize.count && productSize.count > 0) {
        const product = await queryRunner.manager.findOneBy(ProductEntity, {
          id: productSize.productId,
        });
        if (product) {
          product.count =
            parseInt(product.count.toString()) -
            parseInt(productSize.count.toString());
          await queryRunner.manager.save(ProductEntity, product);
        } else {
          throw new NotFoundException(NotFoundMessage.Product);
        }
      }
      await queryRunner.manager.delete(ProductSizeEntity, { id });
      await queryRunner.commitTransaction();
      await queryRunner.release();

      return {
        message: PublicMessage.DeleteProductSize,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw error;
    }
  }
}
