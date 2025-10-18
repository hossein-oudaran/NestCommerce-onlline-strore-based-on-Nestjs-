import { HttpService } from "@nestjs/axios";
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import { catchError, lastValueFrom, map } from "rxjs";
import { ZarinpalMessage } from "src/common/enum/messages.enum";

@Injectable()
export class ZarinpalService {
  constructor(private httpService: HttpService) {}

  async sendRequest(data?: any) {
    const { amount, user } = data;
    const PORT = process.env.PORT;
    const options = {
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount: amount * 10,
      callback_url: `http://localhost:${PORT}/verify`,
      description: "Transaction description.",
      metadata: {
        mobile: user?.mobile ?? "",
        email: user?.email ?? "info.test@example.com",
      },
    };
    const result: any = await lastValueFrom(
      this.httpService
        .post(process.env.ZARINPAL_REQUEST_URL, options, {})
        .pipe(map((res) => res.data))
        .pipe(
          catchError((err) => {
            console.log(err);
            throw new InternalServerErrorException(ZarinpalMessage.Error);
          })
        )
    );

    const { code, authority } = result.data;
    if (code == 100 && authority) {
      return {
        code,
        authority,
        gatewayUrl: `${process.env.ZARINPAL_GATEWAY_URL}/${authority}`,
      };
    }
    throw new BadRequestException(ZarinpalMessage.ConnectionFailed);
  }

  async verifyRequest(data?: any) {
    const options = {
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount: data.amount,
      authority: data.authority,
    };
    const result = lastValueFrom(
      this.httpService
        .post(process.env.ZARINPAL_VERIFY_URL, options, {})
        .pipe(map((res) => res.data))
        .pipe(
          catchError((err) => {
            console.log(err);
            throw new InternalServerErrorException(ZarinpalMessage.Error);
          })
        )
    );
    return result;
  }
}
