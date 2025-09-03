import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  
  // Enable validation
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  
  // Enable CORS
  app.enableCors({
    origin: [
      configService.get('CLIENT_URL'),
      configService.get('ADMIN_URL'),
      configService.get('KIOSK_URL'),
      configService.get('SUSPENSION_URL'),
    ],
    credentials: true,
  });
  
  // Set global prefix
  app.setGlobalPrefix('api');
  
  const port = configService.get('PORT') || 3100;
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();