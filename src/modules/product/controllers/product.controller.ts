import { Body, Controller, Post } from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { ProductService } from "../product.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CreateProductDto } from "../dto/product.dto";

@Controller("product")
@ApiTags("Product")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post("")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() createProductDto: CreateProductDto) {}
}
