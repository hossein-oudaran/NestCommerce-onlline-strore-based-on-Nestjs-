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
import { UserAuth } from "src/common/decorators/auth.decorator";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { UpdateAddressDto, UserAddressDto } from "../dto/address.dto";
import { AddressService } from "../services/address.service";

@Controller("user/address")
@ApiTags("Address")
@UserAuth()
export class AddressController {
  constructor(private readonly addressService: AddressService) {}
  @Post("")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async createAddress(@Body() addressDto: UserAddressDto) {
    return await this.addressService.createAddress(addressDto);
  }

  @Put("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateAddressDto: UpdateAddressDto
  ) {
    return await this.addressService.updateAddress(id, updateAddressDto);
  }

  @Get()
  async find() {
    return await this.addressService.findAddresses();
  }

  @Delete("/:id")
  @ApiConsumes(SwaggerConsumes.UrlEncoded, SwaggerConsumes.Json)
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.addressService.deleteAddress(id);
  }

  @Put("/set-default/:addressId")
  async setDefaultAddress(@Param("addressId", ParseIntPipe) addressId: number) {
    return await this.addressService.setDefaultAddress(addressId);
  }
}
