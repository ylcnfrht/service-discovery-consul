import { Injectable } from '@nestjs/common';
import { ConsulService } from './consul.service';
import axios from 'axios';

interface User {
  id: number;
  name?: string;
}

@Injectable()
export class AppService {
  constructor(private readonly consulService: ConsulService) {}

  getHealth(): { status: string } {
    return { status: 'ok' };
  }

  async getOrders() {
    const orders = [
      { id: 101, userId: 1, total: 50 },
      { id: 102, userId: 2, total: 80 },
    ];

    const userServiceUrl = await this.consulService.getServiceUrl('user-service');

    const { data: users }: { data: User[] } = await axios.get<User[]>(`${userServiceUrl}/users`);

    return orders.map((order) => ({
      ...order,
      user: users.find((user) => user.id === order.userId),
    }));
  }
}
