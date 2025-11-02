import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth(): { status: string } {
    console.log('Health check for user-service');
    return this.appService.getHealth();
  }

  @Get('users')
  getUsers() {
    return this.appService.getUsers();
  }
}
