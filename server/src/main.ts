import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('home-devices')
    .setDescription('The home-devices API')
    .setVersion('1.0')
    .addTag('home-devices')
    .addBearerAuth(
      // This adds the Authorize button
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT', // Optional, but good practice
        name: 'Authorization',
        description: 'Enter JWT token',
        in: 'header',
      },
      'Bearer', // Name of the security scheme, used in @ApiBearerAuth() decorator
    )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  console.log('CORS settings applied,', process.env.CORS_CLIENT);
  const allowedOrigins = process.env.CORS_CLIENT
    ? process.env.CORS_CLIENT.split(',')
    : [];

  // Enable CORS for all origins with default settings
  app.enableCors({
    origin: allowedOrigins, // Specify allowed origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Specify allowed methods
    allowedHeaders: 'Content-Type, Accept, Authorization', // Specify allowed headers
    credentials: true, // Allow cookies and authentication headers
  });

  const port = process.env.PORT ?? 3002;
  console.log(`Server is running on port ${port}`);
  await app.listen(port);
}

void bootstrap();
