import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateDiscountDto, UpdateDiscountDto } from "./dto/discount.sto";
import { ProductService } from "../product/services/product.service";
import {
  BadRequestMessage,
  ConflictMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";
import { checkNaN } from "src/common/utils/functions.utils";
import { DeepPartial, Repository } from "typeorm";
import { DiscountEntity } from "./entity/discount.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { DiscountType } from "./enum/type.enum";

@Injectable()
export class DiscountService {
  constructor(
    @InjectRepository(DiscountEntity)
    private discountRepository: Repository<DiscountEntity>,
    private productService: ProductService
  ) {}

  async create(createDiscount: CreateDiscountDto) {
    const { amount, code, expires_in, limit, percent, productId, type } =
      createDiscount;
    let discountObject: DeepPartial<DiscountEntity> = { code };

    if (type === DiscountType.Product) {
      const product = await this.productService.findOneLean(productId);
      discountObject.productId = product.id;
      discountObject.type = DiscountType.Product;
    } else {
      discountObject["type"] = DiscountType.Basket;
    }
    if (limit && !checkNaN(limit)) discountObject.limit = +limit;

    if ((amount && percent) || (!amount && !percent))
      throw new BadRequestException(BadRequestMessage.DiscountTypeConflict);
    if (amount && checkNaN(amount)) {
      throw new BadRequestException(BadRequestMessage.InvalidAmountFormat);
    } else if (amount) {
      discountObject.amount = +amount;
    } else if (percent && checkNaN(percent)) {
      throw new BadRequestException(BadRequestMessage.InvalidPercentFormat);
    } else if (percent) {
      discountObject.percent = +percent;
    }
    if (expires_in) discountObject.expires_in = new Date(expires_in);

    const discount = await this.findDiscountByCode(code);
    if (discount) throw new ConflictException(ConflictMessage.DiscountCode);

    await this.discountRepository.save(discountObject);
    return {
      message: PublicMessage.CreateDiscount,
    };
  }


  async findDiscountByCode(code: string) {
    const discount = await this.discountRepository.findOneBy({ code });
    return discount;
  }

  async update(id: number, updateDto: UpdateDiscountDto) {
    const { type, amount, code, expires_in, limit, percent, productId } =
      updateDto;
    const discount = await this.findOneById(id);
    if (type === DiscountType.Product && productId) {
      const product = await this.productService.findOneLean(productId);
      discount.productId = product.id;
      discount.type = DiscountType.Product;
    } else if (type === DiscountType.Basket) {
      discount.type = DiscountType.Basket;
    }
    if ((amount && discount.percent) || (percent && discount.amount)) {
      throw new BadRequestException(BadRequestMessage.DiscountTypeConflict);
    }
    if (
      (amount && percent) ||
      (amount && discount.percent) ||
      (percent && discount.amount)
    ) {
      throw new BadRequestException(BadRequestMessage.DiscountTypeConflict);
    }
    if (limit && !checkNaN(limit)) discount.limit = +limit;
    if (amount && percent) {
      throw new BadRequestException(BadRequestMessage.DiscountTypeConflict);
    }
    if (amount && checkNaN(amount)) {
      throw new BadRequestException(BadRequestMessage.InvalidAmountFormat);
    } else if (amount) discount.amount = +amount;
    else if (percent && checkNaN(percent)) {
      throw new BadRequestException(BadRequestMessage.InvalidPercentFormat);
    } else if (percent) discount.percent = +percent;

    if (expires_in) discount.expires_in = new Date(expires_in);
    if (code) {
      const discountRow = await this.findDiscountByCode(code);
      if (discountRow && discountRow.id !== id) {
        throw new ConflictException(ConflictMessage.DiscountCode);
      }
      discount.code = code;
    }
    await this.discountRepository.save(discount);
    return {
      message: PublicMessage.UpdateDiscount,
    };
  }

  async find() {
    return await this.discountRepository.find();
  }

  async findOneById(id: number) {
    const discount = await this.discountRepository.findOneBy({ id });
    if (!discount) throw new NotFoundException(NotFoundMessage.Discount);
    return discount;
  }

  async delete(id: number) {
    await this.findOneById(id);
    await this.discountRepository.delete(id);
    return {
      message: PublicMessage.DeleteDiscount,
    };
  }

  async updateUsage(discountId: number, usage: number) {
    await this.discountRepository.update(discountId, { usage });
  }
}
