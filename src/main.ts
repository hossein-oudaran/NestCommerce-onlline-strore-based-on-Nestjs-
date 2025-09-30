import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { SwaggerConfigInit } from "./config/swagger.config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  SwaggerConfigInit(app);
  const port = process.env.PORT;
  await app.listen(port, () => {
    (console.log(`http://localhost:${port}`),
      console.log(`http://localhost:${port}/swagger`));
  });
}
bootstrap();
