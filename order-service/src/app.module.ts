import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConsulService } from './consul.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, ConsulService],
})
export class AppModule {}
