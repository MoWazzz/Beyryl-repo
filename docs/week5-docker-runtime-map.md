# Week 5 - Docker Runtime Map

## 1. Overview

Beyryl uses Docker Compose to run the application and its supporting
services. Docker allows each part of the application to run in its
own container.

## 2. Services

### Backend

The backend container runs the Beyryl API/application.

It communicates with the database and handles requests from the
frontend.

### Database

The database container stores the application's data.

The backend connects to this container using the database environment
variables.

### Frontend

The frontend container serves the user interface, if present.

### Caddy

Caddy acts as the web server/reverse proxy. It receives web requests
and sends them to the correct application service.

## 3. Ports

The Docker Compose file defines which ports are exposed.

For example:

- Backend: [actual port from compose file]
- Frontend: [actual port]
- Database: [actual port, if exposed]
- Caddy: [actual port]

## 4. Volumes

Volumes allow data or files to be shared between the host machine
and containers.

The database volume is especially important because it allows
database data to survive when the container is restarted.

## 5. Environment Variables

Environment variables are used to configure the containers.

They may come from:

- `.env` files
- Docker Compose configuration
- Environment variables on the host
- Values passed directly in `docker-compose.prod.yml`

## 6. Running the Application

The application can be started with:

```bash
docker compose up