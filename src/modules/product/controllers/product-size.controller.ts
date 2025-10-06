import { Body, Controller, Post } from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { ProductService } from "../services/product.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CreateProductDto } from "../dto/product.dto";

@Controller("product-size")
@ApiTags("Product-size")
export class ProductSizeController {
  constructor(private readonly productService: ProductService) {}

  @Post("")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() createProductDto: CreateProductDto) {}
}
