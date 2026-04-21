# Microservices E-Commerce Store

This repository contains a microservices-based backend for an e-commerce platform, built with Node.js, Express, and Docker.

## Architecture

The system is composed of the following services, orchestrated using Docker Compose and routed through an NGINX API Gateway:

- **API Auth (`/api_auth`)**: Handles user authentication and authorization.
- **API Client (`/api_client`)**: Manages client/customer information.
- **API Product (`/api_product`)**: Manages the product catalog.
- **API Command (`/api_command`)**: Manages customer orders and commands.
- **Gateway (`/gateway`)**: NGINX reverse proxy acting as the main entry point to route requests to the appropriate microservices.

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Running the Application

1. Clone the repository and navigate into the project root:

   ```bash
   git clone https://github.com/0xsnowZ/cloud-native.git
   cd cloud-native
   ```

2. Start the services using Docker Compose:

   ```bash
   docker-compose up --build
   ```

3. The services will be available through the NGINX gateway. Check the `docker-compose.yml` and `gateway/nginx.conf` for specific port mappings and route definitions.
