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
import { ProductService } from "../services/product.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CreateProductDto, UpdateProductDto } from "../dto/product.dto";

@Controller("product")
@ApiTags("Product")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post("")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() createProductDto: CreateProductDto) {
    return await this.productService.create(createProductDto);
  }

  @Get("")
  async find() {
    return await this.productService.find();
  }

  @Get("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return await this.productService.findOne(id);
  }

  @Put("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Body() updateProductDto: UpdateProductDto,
    @Param("id", ParseIntPipe) id: number
  ) {
    return await this.productService.update(id, updateProductDto);
  }

  @Delete("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.productService.delete(id);
  }
}
