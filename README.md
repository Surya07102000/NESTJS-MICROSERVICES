# NestJS Microservices POC

A proof-of-concept microservices architecture built with NestJS, featuring a Gateway, User Service, and Order Service.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Gateway       │    │   User Service  │    │  Order Service  │
│   (Port 3000)   │◄──►│   (Port 8877)   │    │   (Port 8878)   │
│                 │    │                 │    │                 │
│ - HTTP Routes   │    │ - User Data     │    │ - Order Data    │
│ - Service Calls │    │ - TCP Server    │    │ - TCP Server    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Services

### Gateway Service
- **Port**: 3000
- **Purpose**: HTTP API Gateway that routes requests to microservices
- **Endpoints**:
  - `GET /users` - Fetch users from User Service
  - `GET /orders` - Fetch orders from Order Service

### User Service
- **Port**: 8877
- **Purpose**: Manages user data
- **Transport**: TCP
- **Commands**:
  - `get-users` - Returns list of users

### Order Service
- **Port**: 8878
- **Purpose**: Manages order data
- **Transport**: TCP
- **Commands**:
  - `get-orders` - Returns list of orders

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nestjs-microservices
```

2. Install dependencies:
```bash
npm install
```

## 🏃‍♂️ Running the Services

### Start All Services (Recommended)

Open 3 separate terminal windows and run:

**Terminal 1 - User Service:**
```bash
npm run start:user
```

**Terminal 2 - Order Service:**
```bash
npm run start:order
```

**Terminal 3 - Gateway:**
```bash
npm run start:gateway
```

### Individual Service Commands

```bash
# Start Gateway
npm run start:gateway

# Start User Service
npm run start:user

# Start Order Service
npm run start:order

# Build project
npm run build

# Start in development mode
npm run start:dev
```

## 🧪 Testing the API

Once all services are running, you can test the endpoints:

### Get Users
```bash
curl http://localhost:3000/users
```

**Response:**
```json
[
  { "id": 1, "name": "Surya" },
  { "id": 2, "name": "Kanta" }
]
```

### Get Orders
```bash
curl http://localhost:3000/orders
```

**Response:**
```json
[
  { "id": 101, "userId": 1, "item": "Laptop" },
  { "id": 102, "userId": 2, "item": "Phone" }
]
```

## 🛠️ Technology Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Transport**: TCP (for microservice communication)
- **HTTP Server**: Express (via @nestjs/platform-express)
- **Runtime**: Node.js

## 📁 Project Structure

```
nestjs-microservices/
├── apps/
│   ├── gateway/
│   │   └── src/
│   │       ├── gateway.controller.ts
│   │       ├── gateway.module.ts
│   │       └── main.ts
│   ├── user-service/
│   │   └── src/
│   │       ├── user.controller.ts
│   │       ├── user.module.ts
│   │       ├── user.service.ts
│   │       └── main.ts
│   └── order-service/
│       └── src/
│           ├── order.controller.ts
│           ├── order.module.ts
│           ├── order.service.ts
│           └── main.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Configuration

### Port Configuration
- **Gateway**: 3000 (HTTP)
- **User Service**: 8877 (TCP)
- **Order Service**: 8878 (TCP)

### Environment Variables
Create a `.env` file in the root directory for environment-specific configurations:

```env
# Gateway
GATEWAY_PORT=3000

# User Service
USER_SERVICE_PORT=8877
USER_SERVICE_HOST=127.0.0.1

# Order Service
ORDER_SERVICE_PORT=8878
ORDER_SERVICE_HOST=127.0.0.1
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Find process using port 3000
   netstat -ano | findstr :3000
   
   # Kill the process
   taskkill /PID <PID_NUMBER> /F
   ```

2. **Service Connection Refused**
   - Ensure all microservices are running before starting the gateway
   - Check if ports 8877 and 8878 are available

3. **TypeScript Compilation Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check TypeScript version compatibility

## 🚀 Development

### Adding New Services

1. Create a new service directory under `apps/`
2. Implement the service with TCP transport
3. Add the service client to the gateway controller
4. Update the startup scripts in `package.json`

### Adding New Endpoints

1. Add new message patterns in the microservice controller
2. Add corresponding HTTP routes in the gateway controller
3. Implement the business logic in the service

## 📝 License

This project is for educational purposes and proof-of-concept demonstration.

## 👨‍💻 Author

**Surya** - NestJS Microservices POC

---

## 🎯 Next Steps

- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement authentication and authorization
- [ ] Add API documentation with Swagger
- [ ] Implement logging and monitoring
- [ ] Add unit and integration tests
- [ ] Containerize with Docker
- [ ] Add CI/CD pipeline
