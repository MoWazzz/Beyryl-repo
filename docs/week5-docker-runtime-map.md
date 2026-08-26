# Week 5 - Docker Runtime Map
## 1. Overview

This project is a NestJS backend application that uses PostgreSQL as its database.

PostgreSQL is running inside Docker, while the NestJS application is running locally.

The main setup is:

Client
   |
   v
NestJS API
localhost:3000
   |
   v
TypeORM
   |
   v
PostgreSQL
Docker container: pg-training
port: 5432
## 2. Docker Setup

The project uses docker-compose.yml.

There is one Docker service:

postgres

The PostgreSQL Docker container is called:

pg-training

The container uses:

postgres:16

This means the project is using PostgreSQL version 16.

The database port is:

5432

The Docker port mapping is:

5432:5432

This allows the NestJS application running on the computer to connect to PostgreSQL through port 5432.

## 3. PostgreSQL Configuration

The database is configured with the following settings:

Database user: postgres
Database name: nestjs_typeorm
Database port: 5432

The password is stored through environment configuration and should not be committed to GitHub.

The Docker container is configured with:

restart: unless-stopped

This means Docker will restart the PostgreSQL container automatically unless it was manually stopped.

## 4. PostgreSQL Logs

I checked the Docker logs using:

docker compose logs

The logs showed that PostgreSQL started successfully.

The important message was:

database system is ready to accept connections

This confirms that PostgreSQL was running and ready to receive connections.

The logs also showed:

listening on IPv4 address "0.0.0.0", port 5432

This confirms that PostgreSQL was listening on port 5432.

The database was also able to keep existing data:

PostgreSQL Database directory appears to contain a database; Skipping initialization

This means the existing database data was reused.

## 5. Backend Application

The backend is built using NestJS.

The project contains an items module with:

items.controller.ts
items.service.ts
items.module.ts
dto/
entities/

The controller handles requests and the service contains the application logic.

The backend uses TypeORM to communicate with PostgreSQL.

## 6. Database Connection

The database connection is configured using environment variables.

The important settings are:

POSTGRES_HOST
POSTGRES_PORT
POSTGRES_USERNAME
POSTGRES_PASSWORD
POSTGRES_DATABASE

The NestJS application uses these values to connect to PostgreSQL.

The project uses:

synchronize: false

This means TypeORM does not automatically change the database structure.

Instead, the project uses database migrations.

Migration commands are available in package.json:

pnpm migration:generate
pnpm migration:run
pnpm migration:revert
## 7. Backend Logs

I started the NestJS backend using:

pnpm start:dev

The application compiled successfully:

Found 0 errors. Watching for file changes.

The database modules also initialized successfully:

DatabaseModule dependencies initialized
TypeOrmCoreModule dependencies initialized

The Items module was initialized:

ItemsModule dependencies initialized

The application registered the following routes:

POST   /items
GET    /items
GET    /items/:id
PATCH  /items/:id
DELETE /items/:id

The final startup message was:

Nest application successfully started

This confirms that the backend started successfully.

## 8. API Testing

I tested the Items API using PowerShell:

Invoke-WebRequest http://localhost:3000/items -UseBasicParsing

The API returned:

StatusCode        : 200
StatusDescription : OK

The response contained item information in JSON format.

I also tested the CRUD operations:

Create an item using POST /items
Read items using GET /items
Read a single item using GET /items/:id
Update an item using PATCH /items/:id
Delete an item using DELETE /items/:id

The CRUD operations were tested successfully.

## 9. Root URL Test

I tested:

Invoke-WebRequest http://localhost:3000

The application returned:

{
  "message": "Cannot GET /",
  "error": "Not Found",
  "statusCode": 404
}

This is not a backend failure.

It means that the application is running, but there is no GET / route.

The /items endpoint is the API endpoint provided by this application.

## 10. Errors Found in the Logs

Some SQL errors appeared in the PostgreSQL logs during testing.

One was a SQL syntax error caused by an invalid SQL query.

There was also a foreign key error when trying to delete item 4.

The database reported that item 4 was still referenced by the comment table.

In simple terms, PostgreSQL prevented the item from being deleted because comments were still connected to that item.

This is expected database protection and prevents broken relationships between tables.

## 11. Troubleshooting
PostgreSQL is not running

Check the Docker container:

docker compose ps

If the container is not running, start it with:

docker compose up -d
Check PostgreSQL logs

Use:

docker compose logs

Look for:

database system is ready to accept connections
Check the NestJS application

Start the backend with:

pnpm start:dev

The application should show:

Nest application successfully started
API is not responding

Check that NestJS is running on port 3000.

Then test:

Invoke-WebRequest http://localhost:3000/items -UseBasicParsing

A successful request should return:

StatusCode : 200
## 12. Conclusion

The Docker and backend setup was tested successfully.

PostgreSQL 16 runs inside the Docker container pg-training on port 5432.

The NestJS backend runs locally on port 3000 and connects to PostgreSQL using TypeORM.

The /items API works successfully and the CRUD operations were tested.

The logs confirm that both the database and backend start correctly.

The project currently uses docker-compose.yml and contains one Docker service, PostgreSQL. There is no separate docker-compose.prod.yml, frontend container, Caddy container, or worker container in this project.