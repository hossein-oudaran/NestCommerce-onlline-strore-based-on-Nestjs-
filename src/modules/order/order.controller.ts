import { Controller, Get, Param, ParseIntPipe, Put } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { OrderService } from "./order.service";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("order")
@ApiTags("Order")
@AccessPermission("all_actions")
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get("/ordered")
  async getAllOrdered() {
    return await this.orderService.getAllOrdered();
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.findById(id);
  }

  @Put(":id/in-process")
  async setInProcess(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.setInProcess(id);
  }

  @Put(":id/packed")
  async setPacked(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.setPacked(id);
  }

  @Put(":id/in-transit")
  async setToTransit(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.setToTransit(id);
  }

  @Put(":id/delivered")
  async delivery(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.delivery(id);
  }

  @Put(":id/cancel")
  async cancel(@Param("id", ParseIntPipe) id: number) {
    return await this.orderService.canceled(id);
  }
}
