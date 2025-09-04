import { Injectable } from '@nestjs/common';

@Injectable()
export class OrderService {
  private orders = [
    { id: 101, userId: 1, item: 'Laptop' },
    { id: 102, userId: 2, item: 'Phone' },
  ];

  getOrders() {
    return this.orders;
  }
}
