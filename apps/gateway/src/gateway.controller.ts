import { Controller, Get, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ClientProxyFactory, Transport, ClientProxy } from '@nestjs/microservices';

@Controller()
export class GatewayController implements OnModuleInit, OnModuleDestroy {
  private userClient: ClientProxy;
  private orderClient: ClientProxy;

  constructor() {
    this.userClient = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host: '127.0.0.1', port: 8877 },
    });

    this.orderClient = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host: '127.0.0.1', port: 8878 },
    });
  }

  async onModuleInit() {
    await this.userClient.connect();
    await this.orderClient.connect();
  }

  async onModuleDestroy() {
    await this.userClient.close();
    await this.orderClient.close();
  }

  @Get('users')
  async getUsers() {
    try {
      return await this.userClient.send({ cmd: 'get-users' }, {}).toPromise();
    } catch (error) {
      return { error: 'User service is not available', message: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  @Get('orders')
  async getOrders() {
    try {
      return await this.orderClient.send({ cmd: 'get-orders' }, {}).toPromise();
    } catch (error) {
      return { error: 'Order service is not available', message: error instanceof Error ? error.message : 'Unknown error' };
    }
  }
}
