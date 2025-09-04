import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { OrderModule } from './order.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(OrderModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 8878 },
  });
  await app.listen();
  console.log('✅ Order Service running on TCP port 8878');
}
bootstrap();
