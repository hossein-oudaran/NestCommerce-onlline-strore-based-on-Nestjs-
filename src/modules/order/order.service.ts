import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { OrderEntity } from "./entity/order.entity";
import { OrderStatus } from "./enum/order-status.enum";
import {
  BadRequestMessage,
  NotFoundMessage,
  PublicMessage,
} from "src/common/enum/messages.enum";

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>
  ) {}
  getAllOrdered() {
    return this.orderRepository.find({
      where: {
        status: OrderStatus.Ordered,
      },
    });
  }

  async findById(orderId: number) {
    const order = await this.orderRepository.findOneBy({ id: orderId });
    if (!order) throw new NotFoundException(NotFoundMessage.Order);
    return order;
  }

  async setInProcess(orderId: number) {
    const order = await this.findById(orderId);
    if (order.status !== OrderStatus.Ordered)
      throw new BadRequestException(BadRequestMessage.OrderNotPaid);
    order.status = OrderStatus.InProcess;
    await this.orderRepository.save(order);
    return {
      message: PublicMessage.ChangeStatus,
    };
  }

  async setPacked(orderId: number) {
    const order = await this.findById(orderId);
    if (order.status !== OrderStatus.InProcess)
      throw new BadRequestException(BadRequestMessage.OrderNotProcess);
    order.status = OrderStatus.Packed;
    await this.orderRepository.save(order);
    return {
      message: PublicMessage.ChangeStatus,
    };
  }

  async setToTransit(orderId: number) {
    const order = await this.findById(orderId);
    if (order.status !== OrderStatus.Packed)
      throw new BadRequestException(BadRequestMessage.OrderNotPacked);
    order.status = OrderStatus.InTransit;
    await this.orderRepository.save(order);
    return {
      message: PublicMessage.ChangeStatus,
    };
  }
  
  async delivery(orderId: number) {
    const order = await this.findById(orderId);
    if (order.status !== OrderStatus.InTransit)
      throw new BadRequestException(BadRequestMessage.OrderNotInTransit);
    order.status = OrderStatus.Delivered;
    await this.orderRepository.save(order);
    return {
      message: PublicMessage.ChangeStatus,
    };
  }
  
  async canceled(orderId: number) {
    const order = await this.findById(orderId);
    if (
      order.status === OrderStatus.Canceled ||
      order.status === OrderStatus.Pending
    )
      throw new BadRequestException(BadRequestMessage.CannotCancelOrder);
    order.status = OrderStatus.Canceled;
    await this.orderRepository.save(order);
    return {
      message: PublicMessage.Canceled,
    };
  }
}
