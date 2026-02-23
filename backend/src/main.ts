import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,

      exceptionFactory: (errors) => {
        const formattedErrors: any = {};

        errors.forEach((err) => {
          const field = err.property;
          const messages = Object.values(err.constraints || {});

          formattedErrors[field] = messages;
        });

        return new BadRequestException({
          success: false,
          message: '[BAD_REQUEST]',
          errors: formattedErrors,
        });
      },
    }),
  );

  app.enableCors({
    origin: [
      'http://localhost:3010',
      'http://localhost:3000'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3010);
}
bootstrap();
