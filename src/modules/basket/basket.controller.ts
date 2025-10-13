import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Post,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { BasketService } from "./basket.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { BasketDto } from "./dto/product.dto";

@Controller("Basket")
@ApiTags("Basket")
export class BasketController {
  constructor(private readonly basketService: BasketService) {}

  @Post("/add")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async addToBasket(@Body() basketDto: BasketDto) {
    return await this.basketService.addToBasket(basketDto);
  }

  @Delete("/remove")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async removeFromBasket(@Body() basketDto: BasketDto) {
    return await this.basketService.removeFromBasket(basketDto);
  }

  @Delete("/remove/:id")
  async removeFromBasketById(@Param("id", ParseIntPipe) id: number) {
    return await this.basketService.removeFromBasketById(id);
  }
}
