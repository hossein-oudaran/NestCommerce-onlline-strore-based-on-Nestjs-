import { Controller, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { PaymentService } from "./payment.service";

@Controller("Payment")
@ApiTags("payment")
export class PaymentController {
      constructor(
            private readonly paymentService:PaymentService
      ){}

      @Post()
      async create(){
            return await this.paymentService.create()
      }
}