import {
  FileFieldsInterceptor,
  FileInterceptor,
} from "@nestjs/platform-express";
import { MulterField } from "@nestjs/platform-express/multer/interfaces/multer-options.interface";
import { memoryStorage } from "multer";

export function UploadFileS3(fieldName: string) {
  return FileInterceptor(fieldName, {
    storage: memoryStorage(),
  });
}

export function UploadFileFieldS3(uploadFields: MulterField[]) {
  return class UploadUtility extends FileFieldsInterceptor(uploadFields, {
    storage: memoryStorage(),
  }) {};
}
