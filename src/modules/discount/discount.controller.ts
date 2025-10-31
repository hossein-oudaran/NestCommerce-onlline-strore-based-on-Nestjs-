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
import { DiscountService } from "./discount.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { CreateDiscountDto, UpdateDiscountDto } from "./dto/discount.sto";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("Discount")
@ApiTags("Discount")
@AccessPermission("all_actions")
export class DiscountController {
  constructor(private readonly discountService: DiscountService) {}

  @Post()
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async create(@Body() createDiscount: CreateDiscountDto) {
    return await this.discountService.create(createDiscount);
  }

  @Get()
  async find() {
    return await this.discountService.find();
  }

  @Put("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateDiscountDto
  ) {
    return await this.discountService.update(id, updateDto);
  }

  @Delete("/:id")
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.discountService.delete(id);
  }
}
