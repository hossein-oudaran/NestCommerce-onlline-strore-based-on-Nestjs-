import { Controller, Get, Post, Query, Res } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { PaymentService } from "./payment.service";
import { UserAuth } from "src/common/decorators/auth.decorator";
import { Response } from "express";

@Controller("Payment")
@ApiTags("payment")
@UserAuth()
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  async create() {
    return await this.paymentService.create();
  }

  @Get("/verify")
  async verify(
    @Query("Authority") authority: string,
    @Query("Status") status: string,
    @Res() res: Response
  ) {
    const url = await this.paymentService.verify(authority, status);
    return res.redirect(url);
  }

  @Get()
  async find() {
    return await this.paymentService.find();
  }
}
