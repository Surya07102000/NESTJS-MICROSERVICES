import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { UserModule } from './user.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(UserModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 8877 },
  });
  await app.listen();
  console.log('✅ User Service running on TCP port 8877');
}
bootstrap();
