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
import { AddColorDto, UpdateColorDto } from "../dto/color.dto";
import { ProductColorService } from "../services/product-color.service";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("product-color")
@ApiTags("Product-color")
export class ProductColorController {
  constructor(private readonly productColorService: ProductColorService) {}

  @Post("")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() colorDto: AddColorDto) {
    return await this.productColorService.create(colorDto);
  }

  @Put("/:id")
  @AccessPermission("all_actions")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateColorDto: UpdateColorDto
  ) {
    return await this.productColorService.update(id, updateColorDto);
  }

  @Get("/:productId")
  async find(@Param("productId", ParseIntPipe) productId: number) {
    return await this.productColorService.find(productId);
  }

  @Delete("/:id")
  @AccessPermission("all_actions")
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.productColorService.delete(id);
  }
}
