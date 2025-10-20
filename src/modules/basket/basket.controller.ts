import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { BasketService } from "./basket.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { BasketDto } from "./dto/product.dto";
import { AddDiscountToBasketDto } from "./dto/discount.dto";
import { UserAuth } from "src/common/decorators/auth.decorator";

@Controller("Basket")
@ApiTags("Basket")
@UserAuth()
export class BasketController {
  constructor(private readonly basketService: BasketService) {}

  @Post("/add")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async addToBasket(@Body() basketDto: BasketDto) {
    return await this.basketService.addToBasket(basketDto);
  }

  @Get()
  async getBasket() {
    return await this.basketService.getBasket();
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

  @Post("/add-discount")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async addCodeToBasket(@Body() discountDto: AddDiscountToBasketDto) {
    return await this.basketService.addCodeToBasket(discountDto);
  }

  @Delete("/remove-discount")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async removeDiscountFromBasket(@Body() discountDto: AddDiscountToBasketDto) {
    return await this.basketService.removeDiscountFromBasket(discountDto);
  }
}
