import { Injectable, OnModuleInit } from '@nestjs/common';
import Consul from 'consul';

interface IConsulService {
  ServicePort: number;
  ServiceAddress?: string;
}

@Injectable()
export class ConsulService implements OnModuleInit {
  private consul: Consul;
  private readonly consulHost = process.env.CONSUL_HOST || 'localhost';
  private readonly consulPort = Number(process.env.CONSUL_PORT) || 8500;
  private readonly serviceName = process.env.SERVICE_NAME || 'order-service';
  private readonly serviceHost = process.env.SERVICE_HOST || 'localhost';
  private readonly servicePort = Number(process.env.SERVICE_PORT) || 3002;
  private readonly serviceId = `${this.serviceName}-${this.serviceHost}-${this.servicePort}`;

  constructor() {
    this.consul = new Consul({
      host: this.consulHost,
      port: this.consulPort,
    });
  }

  async onModuleInit() {
    await this.registerService();
  }

  private async registerService() {
    console.log('Registering service with Consul:', this.serviceId);

    await this.consul.agent.service.register({
      id: this.serviceId,
      name: this.serviceName,
      address: this.serviceHost,
      port: this.servicePort,
      check: {
        name: this.serviceName,
        http: `http://host.docker.internal:${this.servicePort}/health`,
        interval: '10s',
        timeout: '5s',
        deregistercriticalserviceafter: '1m',
      },
    });
  }

  async onModuleDestroy() {
    await this.deregisterService();
  }

  private async deregisterService() {
    console.log('Deregistering service with Consul:', this.serviceId);

    await this.consul.agent.service.deregister(this.serviceId);
  }

  async getServiceUrl(serviceName: string) {
    const services = (await this.consul.catalog.service.nodes(serviceName)) as unknown as IConsulService[];

    if (!services.length) throw new Error(`Service ${serviceName} not found`);

    const service: IConsulService = services[0];

    return `http://${service.ServiceAddress}:${service.ServicePort}`;
  }
}
