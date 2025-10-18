import { Injectable } from "@nestjs/common";
import { BasketService } from "../basket/basket.service";
import { ZarinpalService } from "../http/http.service";

@Injectable()
export class PaymentService {
  constructor(
    private basketService: BasketService,
    private zarinpalService: ZarinpalService
  ) {}
  async create() {
    const user = { email: "hossein.oudaran@gmail.com", mobile: "0912376275" };
    const basket = await this.basketService.getBasket();
    return await this.zarinpalService.sendRequest({
      amount: basket.finalAmount,
      user,
    });
  }
}
