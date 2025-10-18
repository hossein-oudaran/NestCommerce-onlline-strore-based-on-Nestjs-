import { HttpModule } from "@nestjs/axios";
import { Global, Module } from "@nestjs/common";
import { ZarinpalService } from "./http.service";

@Global()
@Module({
  imports: [
    HttpModule.register({
      maxRedirects: 5,
      timeout: 5000,
    }),
  ],
  providers: [ZarinpalService],          
  exports: [HttpModule, ZarinpalService],
})
export class HttpApiModule {}
