import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth(): { status: string } {
    console.log('Health check for order-service');
    return this.appService.getHealth();
  }

  @Get('orders')
  async getOrders(): Promise<any[]> {
    return await this.appService.getOrders();
  }
}
