# Service Discovery with Consul

A microservices example demonstrating service discovery using Consul and NestJS.

## Overview

This project consists of two microservices:

- **user-service** (Port: 3001) - Provides user data
- **order-service** (Port: 3002) - Provides order data and discovers user-service via Consul

## Quick Start

### 1. Start Consul

```bash
docker-compose up -d consul
```

Access Consul UI at http://localhost:8500

### 2. Start Services

**user-service:**

```bash
cd user-service
npm install
npm run build
PORT=3001 SERVICE_NAME=user-service SERVICE_HOST=localhost SERVICE_PORT=3001 CONSUL_HOST=localhost CONSUL_PORT=8500 npm run start:prod
```

**order-service:**

```bash
cd order-service
npm install
npm run build
PORT=3002 SERVICE_NAME=order-service SERVICE_HOST=localhost SERVICE_PORT=3002 CONSUL_HOST=localhost CONSUL_PORT=8500 npm run start:prod
```

### Development Mode

```bash
# Terminal 1 - user-service
cd user-service
npm install
SERVICE_NAME=user-service SERVICE_HOST=localhost SERVICE_PORT=3001 CONSUL_HOST=localhost CONSUL_PORT=8500 npm run start:dev

# Terminal 2 - order-service
cd order-service
npm install
SERVICE_NAME=order-service SERVICE_HOST=localhost SERVICE_PORT=3002 CONSUL_HOST=localhost CONSUL_PORT=8500 npm run start:dev
```

## API Endpoints

**User Service:**

- `GET /health` - Health check
- `GET /users` - Get all users

**Order Service:**

- `GET /health` - Health check
- `GET /orders` - Get orders with user data

**Example:**

```bash
curl http://localhost:3001/users
curl http://localhost:3002/orders
```

## How It Works

1. Services register themselves with Consul on startup
2. Consul performs health checks every 10 seconds
3. `order-service` discovers `user-service` via Consul
4. Service calls are made using discovered URLs

## Environment Variables

| Variable       | Description      | Default                           |
| -------------- | ---------------- | --------------------------------- |
| `SERVICE_NAME` | Service name     | `user-service` or `order-service` |
| `SERVICE_HOST` | Service host     | `localhost`                       |
| `SERVICE_PORT` | Service port     | `3001` (user) or `3002` (order)   |
| `CONSUL_HOST`  | Consul host      | `localhost`                       |
| `CONSUL_PORT`  | Consul port      | `8500`                            |
| `PORT`         | HTTP server port | `3001` (user) or `3002` (order)   |

## Requirements

- Node.js 18+
- Docker (for Consul)
