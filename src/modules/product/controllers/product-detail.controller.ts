import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { ProductDetailService } from "../services/product-detail.service";
import { AddDetailDto, UpdateDetailDto } from "../dto/detail.dto";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("product-detail")
@ApiTags("Product-detail")
export class ProductDetailController {
  constructor(private readonly productDetailService: ProductDetailService) {}

  
  @Post("")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() detailDto: AddDetailDto) {
    return await this.productDetailService.create(detailDto);
  }

  @Put("/:id")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() detailDto: UpdateDetailDto
  ) {
    return await this.productDetailService.update(id, detailDto);
  }

  @Get("/product/:productId")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async find(@Param("productId", ParseIntPipe) productId: number) {
    return await this.productDetailService.find(productId);
  }

  @Delete("/:id")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.productDetailService.delete(id);
  }
}
