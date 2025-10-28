import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
  UnauthorizedException,
} from "@nestjs/common";
import { BasketDto } from "./dto/product.dto";
import { ProductService } from "../product/services/product.service";
import {
  AuthMessages,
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
import { AddDiscountToBasketDto } from "./dto/discount.dto";
import { DiscountService } from "../discount/discount.service";
import { DiscountType } from "../discount/enum/type.enum";
import { BasketProduct } from "./types/basket.type";
import { ProductEntity } from "../product/entities/product.entity";
import { DiscountEntity } from "../discount/entity/discount.entity";
import { REQUEST } from "@nestjs/core";
import { Request } from "express";

@Injectable({ scope: Scope.REQUEST })
export class BasketService {
  constructor(
    private productService: ProductService,
    private productColorService: ProductColorService,
    private productSizeService: ProductSizeService,
    @InjectRepository(BasketEntity)
    private basketRepository: Repository<BasketEntity>,
    private discountService: DiscountService,
    @Inject(REQUEST) private request: Request
  ) {}

  async addToBasket(basketDto: BasketDto) {
    const { id: userId } = this.request?.user;
    if (!userId) throw new UnauthorizedException(AuthMessages.PleaseLogin);
    const { colorId, productId, sizeId } = basketDto;
    let color: ProductColorEntity | undefined;
    let size: ProductSizeEntity | undefined;
    let where: FindOptionsWhere<BasketEntity> = { userId };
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
        userId,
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

  async getBasket() {
    const { id: userId } = this.request?.user;
    const items = await this.basketRepository.find({
      where: { userId },
      relations: { color: true, size: true, discount: true, product: true },
    });

    if (!items.length)
      throw new BadRequestException(BadRequestMessage.BasketIsEmpty);

    let products: BasketProduct[] = [];
    let discounts: DiscountEntity[] = [];
    let totalPrice = 0;
    let totalDiscountAmount = 0;
    let finalAmount = 0;

    const basketDiscount = items.find(
      (i) => i.discount && i.discount.type === DiscountType.Basket
    )?.discount;

    for (const item of items) {
      const { color, size, product, count } = item;

      const basePrice = await this.getBasePrice(product, size, color);
      let priceAfterDiscount = basePrice;

      let effectiveDiscount: DiscountEntity | null = null;
      if (product.active_discount && product.discount) {
        effectiveDiscount = {
          type: DiscountType.Product,
          amount: +product.discount,
        } as DiscountEntity;
      }

      if (
        item.discount?.type === DiscountType.Product &&
        this.validateDiscount(item.discount)
      ) {
        effectiveDiscount = item.discount;
      }

      if (effectiveDiscount) {
        if (effectiveDiscount.percent) {
          priceAfterDiscount =
            basePrice - (basePrice * effectiveDiscount.percent) / 100;
        } else if (effectiveDiscount.amount) {
          priceAfterDiscount = basePrice - effectiveDiscount.amount;
        }
        if (priceAfterDiscount < 0) priceAfterDiscount = 0;
        discounts.push(effectiveDiscount);
      }

      totalPrice += basePrice * count;
      totalDiscountAmount += (basePrice - priceAfterDiscount) * count;
      finalAmount += priceAfterDiscount * count;

      products.push({
        id: product.id,
        title: product.title,
        slug: product.slug,
        price: basePrice,
        finalPrice: priceAfterDiscount,
        discount: product.discount || 0,
        active_discount: product.active_discount || false,
        discountCode: effectiveDiscount?.code || null,
        count,
        sizeId: size?.id || null,
  colorId: color?.id || null,
     
      });
    }

    if (basketDiscount && this.validateDiscount(basketDiscount)) {
      let basketDiscountAmount = basketDiscount.percent
        ? (finalAmount * basketDiscount.percent) / 100
        : basketDiscount.amount || 0;

      if (basketDiscountAmount > finalAmount)
        basketDiscountAmount = finalAmount;

      finalAmount -= basketDiscountAmount;
      totalDiscountAmount += basketDiscountAmount;
      discounts.push(basketDiscount);
    }

    return {
      products,
      discounts,
      totalPrice,
      totalDiscountAmount,
      finalAmount,
    };
  }

  async removeFromBasket(basketDto: BasketDto) {
    const { id: userId } = this.request?.user;
    const { colorId, productId, sizeId } = basketDto;
    let color: ProductColorEntity | undefined;
    let size: ProductSizeEntity | undefined;
    let where: FindOptionsWhere<BasketEntity> = { userId };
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
    const { id: userId } = this.request?.user;
    let basketItem = await this.basketRepository.findOneBy({ id, userId });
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

  async addCodeToBasket(discountDto: AddDiscountToBasketDto) {
    const { id: userId } = this.request?.user;
    const { code } = discountDto;

    const discount = await this.discountService.findDiscountByCode(code);
    if (!discount) throw new NotFoundException(NotFoundMessage.Discount);
    if (
      discount.limit &&
      (discount.limit < 1 || discount.limit <= discount.usage)
    )
      throw new BadRequestException(BadRequestMessage.DiscountLimitExceeded);
    if (discount?.expires_in && discount.expires_in <= new Date())
      throw new BadRequestException(BadRequestMessage.DiscountExpired);
    const existDiscount = await this.basketRepository.findOneBy({
      discountId: discount?.id,
      userId,
    });
    if (existDiscount)
      throw new BadRequestException(BadRequestMessage.DiscountAlreadyApplied);
    if (discount.type === DiscountType.Product) {
      if (!discount.productId)
        throw new BadRequestException(
          BadRequestMessage.InvalidDiscountProductConfig
        );
      const basketItem = await this.basketRepository.findOneBy({
        productId: discount?.productId,
        userId,
      });
      if (!basketItem)
        throw new BadRequestException(
          BadRequestMessage.DiscountProductNotInBasket
        );
      basketItem.discountId = discount.id;
      await this.basketRepository.save(basketItem);
    } else if (discount.type === DiscountType.Basket) {
      const basketItem = await this.basketRepository.find({
        where: { userId },
      });
      if (!basketItem)
        throw new BadRequestException(BadRequestMessage.BasketIsEmpty);
      for (const item of basketItem) {
        item.discountId = discount.id;
      }
      await this.basketRepository.save(basketItem);
      discount.usage = (discount.usage || 0) + 1;
      await this.discountService.updateUsage(discount.id, discount.usage);
    }
    return {
      message: PublicMessage.DiscountApplied,
    };
  }

  async removeDiscountFromBasket(discountDto: AddDiscountToBasketDto) {
    const { id: userId } = this.request?.user;
    const { code } = discountDto;
    const discount = await this.discountService.findDiscountByCode(code);
    if (!discount) throw new NotFoundException(NotFoundMessage.Discount);
    const existDiscount = await this.basketRepository.findOneBy({
      userId,
      discountId: discount?.id,
    });

    if (!existDiscount) throw new NotFoundException(NotFoundMessage.Discount);
    const basketItems = await this.basketRepository.find({
      where: {
        userId,
        discountId: discount.id,
      },
    });

    if (!basketItems.length)
      throw new NotFoundException(NotFoundMessage.Discount);

    for (const item of basketItems) {
      item.discountId = null;
      await this.basketRepository.save(item);
    }
    return {
      message: PublicMessage.DeleteDiscount,
    };
  }

  private async getBasePrice(
    product: ProductEntity,
    size: ProductSizeEntity,
    color: ProductColorEntity
  ): Promise<number> {
    switch (product.type) {
      case ProductType.Coloring:
        return color?.price || 0;
      case ProductType.Sizing:
        return size?.price || 0;
      case ProductType.Single:
        return product.price || 0;
      default:
        return product.price || 0;
    }
  }

  private validateDiscount(discount: DiscountEntity) {
    const validLimit =
      !discount.limit || discount.limit > (discount.usage || 0);
    const validateTime = !discount.type || discount.expires_in > new Date();
    return validLimit && validateTime;
  }
}
