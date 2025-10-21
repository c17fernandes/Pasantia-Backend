import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: "*" });
  console.log("escuchando por el puerto 5000");
  await app.listen(5000);
}
bootstrap();
