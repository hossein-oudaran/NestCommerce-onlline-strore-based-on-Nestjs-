import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
} from "@nestjs/common";
import { BasketService } from "../basket/basket.service";
import { ZarinpalService } from "../http/http.service";
import { REQUEST } from "@nestjs/core";
import { Request } from "express";
import { InjectRepository } from "@nestjs/typeorm";
import { OrderEntity } from "../order/entity/order.entity";
import { Repository } from "typeorm";
import { OrderStatus } from "../order/enum/order-status.enum";
import { UserAddressEntity } from "../user/entity/address.entity";
import { OrderItemsEntity } from "../order/entity/order-items.entity";
import { PaymentEntity } from "./entity/payment.entity";
import * as shortid from "shortid";
import {
  BadRequestMessage,
  NotFoundMessage,
} from "src/common/enum/messages.enum";

@Injectable({ scope: Scope.REQUEST })
export class PaymentService {
  constructor(
    private basketService: BasketService,
    private zarinpalService: ZarinpalService,
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>,
    @InjectRepository(UserAddressEntity)
    private userAddressRepository: Repository<UserAddressEntity>,
    @InjectRepository(OrderItemsEntity)
    private orderItemsRepository: Repository<OrderItemsEntity>,
    @InjectRepository(PaymentEntity)
    private paymentRepository: Repository<PaymentEntity>,

    @Inject(REQUEST) private request: Request
  ) {}
  async create() {
    const user = this.request.user;
    const basket = await this.basketService.getBasket();
    const userAddress = await this.userAddressRepository.findOne({
      where: { userId: user?.id, isDefault: true },
    });
    let order = this.orderRepository.create({
      final_amount: basket.finalAmount,
      total_amount: basket.totalPrice,
      discount_amount: basket.totalDiscountAmount,
      status: OrderStatus.Pending,
      address: userAddress ? { id: userAddress.id } : undefined,
      user: { id: user.id },
    });
    order = await this.orderRepository.save(order);
    let orderItems = basket.products.map((product) => {
      return {
        orderId: order.id,
        productId: product.id,
        sizeId: product?.sizeId || null,
        colorId: product?.colorId || null,
        count: product?.count,
      };
    });
    await this.orderItemsRepository.insert(orderItems);
    const { authority, gatewayUrl } = await this.zarinpalService.sendRequest({
      amount: basket.finalAmount,
      user,
    });
    let payment = this.paymentRepository.create({
      authority,
      amount: basket.finalAmount,
      orderId: order.id,
      invoice_number: shortid.generate(),
      status: false,
      user,
      order,
    });
    payment = await this.paymentRepository.save(payment);
    order.paymentId = payment.id;
    await this.orderRepository.save(order);
    return {
      gatewayUrl,
    };
  }

  async verify(authority: string, status: string) {
    const payment = await this.paymentRepository.findOneBy({ authority });
    if (!payment) throw new NotFoundException(NotFoundMessage.Payment);
    if (payment.status)
      throw new BadRequestException(BadRequestMessage.PaymentAlreadyVerified);
    if (status === "OK") {
      const order = await this.orderRepository.findOneBy({
        id: payment.orderId,
      });
      if (!order) throw new NotFoundException(NotFoundMessage.Order);
      order.status = OrderStatus.Ordered;
      payment.status = true;
      await Promise.all([
        this.orderRepository.save(order),
        this.paymentRepository.save(payment),
      ]);
      return (
        "http://frontendurl.com/payment?status=success?order_no=" + order.id
      );
    } else {
      return "http://frontendurl.com/payment?status=failed";
    }
  }

  async find() {
    return await this.paymentRepository.find({
      order: { created_at: "DESC" },
    });
  }
}
