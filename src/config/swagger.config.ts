import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { SecuritySchemeObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";

export function SwaggerConfigInit(app: INestApplication) {
  const document = new DocumentBuilder()
    .setTitle("Online shop")
    .setDescription("Backend od Online shop")
    .setVersion("v0.0.1")
    .addBearerAuth(SwaggerAuthConfig(), 'Authorization')
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, document);
  SwaggerModule.setup("/swagger", app, swaggerDocument);
}

export function SwaggerAuthConfig(): SecuritySchemeObject {
  return {
    type: "http",
    in: "header",
    bearerFormat: "JWT",
    scheme: "bearer",
  };
}
