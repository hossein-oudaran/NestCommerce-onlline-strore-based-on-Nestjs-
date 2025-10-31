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
import { AddSizeDto, UpdateSizeDto } from "../dto/size.dto";
import { ProductSizeService } from "../services/product-size.service";
import { AccessPermission } from "src/common/decorators/rbac.decorator";
import { Skip_Auth } from "src/common/decorators/skip-auth.decorator";

@Controller("product-size")
@ApiTags("Product-size")
export class ProductSizeController {
  constructor(private readonly productSizeService: ProductSizeService) {}

  @Post("")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() sizeDto: AddSizeDto) {
    return await this.productSizeService.create(sizeDto);
  }

  @Put("/:id")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateSizeDto: UpdateSizeDto
  ) {
    return await this.productSizeService.update(id, updateSizeDto);
  }

  @Get("/:productId")
  async find(@Param("productId", ParseIntPipe) productId: number) {
    return await this.productSizeService.find(productId);
  }

  @Delete("/:id")
  @AccessPermission("all_actions")
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.productSizeService.delete(id);
  }
}
