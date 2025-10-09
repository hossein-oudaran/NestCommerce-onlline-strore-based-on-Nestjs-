import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { SwaggerConfigInit } from "./config/swagger.config";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  SwaggerConfigInit(app);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
 
    })
  );

  const port = process.env.PORT;
  await app.listen(port, () => {
    (console.log(`http://localhost:${port}`),
      console.log(`http://localhost:${port}/swagger`));
  });
}
bootstrap();
