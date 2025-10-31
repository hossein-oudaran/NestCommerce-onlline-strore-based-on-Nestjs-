import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseInterceptors,
} from "@nestjs/common";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { ImageService } from "./image.service";
import { SwaggerConsumes } from "src/common/enum/swagger-consume.enum";
import { UploadFileS3 } from "src/common/interceptor/upload-file.interceptor";
import { UploadedOptionalFile } from "src/common/decorators/multer.decorator";
import { CreateImageDto } from "./dto/image.dto";
import { AccessPermission } from "src/common/decorators/rbac.decorator";

@Controller("image")
@ApiTags("Image")
@AccessPermission("all_actions")
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  @Post()
  @ApiConsumes(SwaggerConsumes.MultipartData)
  @UseInterceptors(UploadFileS3("image"))
  async uploadImage(
    @UploadedOptionalFile()
    image: Express.Multer.File,
    @Body() imageDto: CreateImageDto
  ) {
    return await this.imageService.uploadImage(image, imageDto);
  }

  @Get("product/:productId")
  async getImageByProductId(
    @Param("productId", ParseIntPipe) productId: number
  ) {
    return await this.imageService.getImageByProductId(productId);
  }

  @Delete("/:id")
  async deleteImage(@Param("id", ParseIntPipe) id: number) {
    return await this.imageService.deleteImage(id);
  }
}
