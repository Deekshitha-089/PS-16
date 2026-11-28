# PS-16 | Hospitality Inventory & Dynamic Room Reservation Platform

A web-based hospitality management platform designed to streamline inventory control and room reservation operations using a microservices architecture.

## Overview

PS-16 is a hospitality management application built with React and Spring Boot. The system follows a microservices-based architecture, separating key functionalities into independent services for better modularity, maintainability, and scalability.

## Technology Stack

**Frontend**
- React
- TypeScript
- HTML5
- CSS3

**Backend**
- Java
- Spring Boot
- Spring Cloud

**Database**
- PostgreSQL

**Architecture & Infrastructure**
- Microservices Architecture
- API Gateway
- Netflix Eureka Service Discovery
- REST APIs

## Key Modules

- **Hospitality Frontend:** User interface for interacting with the platform.
- **API Gateway:** Centralized entry point for routing requests to backend services.
- **Authentication Service:** Handles authentication-related operations.
- **Inventory Service:** Manages hospitality inventory operations.
- **Reservation Service:** Handles room reservation operations.
- **Eureka Server:** Provides service registration and discovery.

## Project Structure

```text
PS-16/
│
├── api-gateway/
│   └── api-gateway/
│
├── auth-service/
│
├── eureka-server/
│   └── eureka-server/
│
├── hospitality-frontend/
│
├── inventory-service/
│   └── inventory-service/
│
├── reservation-service/
│   └── reservation-service/
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Java JDK
- PostgreSQL
- Git
- IntelliJ IDEA or Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/Deekshitha-089/PS-16.git
cd PS-16
```

### Frontend Setup

```bash
cd hospitality-frontend
npm install
npm run dev
```

### Backend Setup

1. Configure PostgreSQL database credentials in the respective service configuration files.
2. Open the backend modules in your Java IDE.
3. Start the Eureka Server.
4. Start the Authentication, Inventory, and Reservation services.
5. Start the API Gateway.

Ensure that the required database and service configurations are completed before running the application.

## Architecture

The application follows a microservices architecture in which individual backend services handle specific responsibilities.

- React frontend communicates with backend services through the API Gateway.
- Eureka Server enables service discovery.
- Authentication, Inventory, and Reservation services handle their respective operations.
- PostgreSQL provides relational data storage.

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

## Repository

[GitHub – Deekshitha-089/PS-16](https://github.com/Deekshitha-089/PS-16)

---

**PS-16 — Hospitality Inventory Control and Dynamic Room Reservation Platform**
