import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { BasketDto } from "./dto/product.dto";
import { ProductService } from "../product/services/product.service";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { FindOptionsWhere, Repository } from "typeorm";
import { BasketEntity } from "./entity/basket.entity";
import { ProductType } from "../product/enum/type.enum";
import { checkNaN } from "src/common/utils/functions.utils";
import { ProductColorEntity } from "../product/entities/product-color.entity";
import { ProductSizeEntity } from "../product/entities/product-size.entity";
import { ProductColorService } from "../product/services/product-color.service";
import { ProductSizeService } from "../product/services/product-size.service";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class BasketService {
  constructor(
    private productService: ProductService,
    private productColorService: ProductColorService,
    private productSizeService: ProductSizeService,
    @InjectRepository(BasketEntity)
    private basketRepository: Repository<BasketEntity>
  ) {}

  async addToBasket(basketDto: BasketDto) {
    const { colorId, productId, sizeId } = basketDto;
    let color: ProductColorEntity | undefined;
    let size: ProductSizeEntity | undefined;
    let where: FindOptionsWhere<BasketEntity> = {};
    const product = await this.productService.findOneLean(productId);
    if (product.count === 0) {
      throw new BadRequestException(BadRequestMessage.OutOfStockProduct);
    }
    where.productId = product.id;
    if (product.type === ProductType.Coloring && !colorId) {
      throw new BadRequestException(BadRequestMessage.InvalidColorSelection);
    } else if (product.type === ProductType.Coloring && colorId) {
      if (checkNaN(colorId)) {
        throw new BadRequestException(BadRequestMessage.InvalidColorSelection);
      }
      color = await this.productColorService.findOne(colorId);
      where.colorId = colorId;
    } else if (product.type === ProductType.Sizing && !sizeId) {
      throw new BadRequestException(BadRequestMessage.InvalidSizeSelection);
    } else if (product.type === ProductType.Sizing && sizeId) {
      if (checkNaN(sizeId)) {
        throw new BadRequestException(BadRequestMessage.InvalidSizeSelection);
      }
      size = await this.productSizeService.findOne(sizeId);
      where.sizeId = sizeId;
    }
    let basketItem = await this.basketRepository.findOneBy(where);
    if (basketItem) {
      if (basketItem.count > product.count) {
        throw new BadRequestException(BadRequestMessage.OutOfStockProduct);
      }
      basketItem.count += 1;
    } else {
      basketItem = this.basketRepository.create({
        productId,
        sizeId: size?.id,
        colorId: color?.id,
        count: 1,
      });
    }
    await this.basketRepository.save(basketItem);

    return {
      message: PublicMessage.CreateBasket,
    };
  }

  async removeFromBasket(basketDto: BasketDto) {
    const { colorId, productId, sizeId } = basketDto;
    let color: ProductColorEntity | undefined;
    let size: ProductSizeEntity | undefined;
    let where: FindOptionsWhere<BasketEntity> = {};
    const product = await this.productService.findOneLean(productId);
    where.productId = product.id;
    if (product.type === ProductType.Coloring && !colorId) {
      throw new BadRequestException(BadRequestMessage.InvalidColorSelection);
    } else if (product.type === ProductType.Coloring && colorId) {
      if (checkNaN(colorId)) {
        throw new BadRequestException(BadRequestMessage.InvalidColorSelection);
      }
      color = await this.productColorService.findOne(colorId);
      where.colorId = color.id;
    }
    if (product.type === ProductType.Sizing && !sizeId) {
      throw new BadRequestException(BadRequestMessage.InvalidColorSelection);
    } else if (product.type === ProductType.Sizing && sizeId) {
      if (checkNaN(sizeId)) {
        throw new BadRequestException(BadRequestMessage.InvalidSizeSelection);
      }
      size = await this.productSizeService.findOne(sizeId);
      where.sizeId = size.id;
    }
    let basketItem = await this.basketRepository.findOneBy(where);
    if (basketItem) {
      if (basketItem.count <= 1) {
        await this.basketRepository.delete({ id: basketItem.id });
      } else {
        basketItem.count -= 1;
        await this.basketRepository.save(basketItem);
      }
    } else {
      throw new NotFoundException(NotFoundMessage.Basket);
    }
    return {
      message: PublicMessage.DeleteProductFromBasket,
    };
  }

  async removeFromBasketById(id: number) {
    let basketItem = await this.basketRepository.findOneBy({ id });
    if (basketItem) {
      if (basketItem.count <= 1) {
        await this.basketRepository.delete({ id: basketItem.id });
      } else {
        basketItem.count -= 1;
        await this.basketRepository.save(basketItem);
      }
    } else {
      throw new NotFoundException(NotFoundMessage.Basket);
    }
    return {
      message: PublicMessage.DeleteProductFromBasket,
    };
  }
}
