new CustomerController(service);# Customer Admin API (Node.js + TypeScript)

## Overview

A RESTful API built using **Node.js**, **TypeScript**, and **Express** for managing customer data.

The API provides CRUD operations for customers stored in a **SQL Server** database and includes Swagger UI documentation for testing and exploring the endpoints.

The project follows a layered architecture inspired by clean architecture principles, separating HTTP handling, business logic, and data access.

---

# Technologies Used

## Backend

- Node.js
- TypeScript
- Express.js
- Microsoft SQL Server
- `mssql` SQL Server driver
- Swagger / OpenAPI
- `swagger-jsdoc`
- `swagger-ui-express`
- express-validator
- dotenv
- helmet
- cors

---

# Database

The API uses a SQL Server database with a `Customer` table.

## Customer Table

| Column | Type | Description |
|---|---|---|
| Id | int | Identity primary key |
| FirstName | nvarchar(50) | Customer first name |
| LastName | nvarchar(50) | Customer last name |
| Email | nvarchar(255) | Customer email address |
| CreatedDate | datetime2 | Created timestamp |
| ModifiedDate | datetime2 | Last modified timestamp |
| IsActive | bit | Customer active status |

Database defaults are used for:

- CreatedDate
- ModifiedDate
- IsActive

---

# Project Structure

src
│
├── config
│ └── database.ts
│
├── controllers
│ └── customerController.ts
│
├── dtos
│ ├── createCustomerRequest.ts
│ └── updateCustomerRequest.ts
│
├── middleware
│ ├── appError.ts
│ ├── errorHandler.ts
│ └── validationHandler.ts
│
├── models
│ └── customer.ts
│
├── repositories
│ ├── ICustomerRepository.ts
│ └── customerRepository.ts
│
├── routes
│ └── customerRoutes.ts
│
├── services
│ ├── ICustomerService.ts
│ └── customerService.ts
│
├── swagger
│ ├── swagger.ts
│ └── schemas.ts
│
└── validators
└── customerValidator.ts



---

# Architecture

The API follows a layered architecture:

HTTP Request
  |
  v
Controller
  |
  v
Service
  |
  v
Repository
  |
  v
Sql Server DB
  

## Controller Layer

Responsible for:

- Handling HTTP requests
- Returning HTTP responses
- Calling services

Controllers do not contain database logic.

---

## Service Layer

Responsible for:

- Business rules
- Customer validation logic
- Handling application errors

The service layer depends on repository interfaces.

---

## Repository Layer

Responsible for:

- SQL Server communication
- Executing queries
- Mapping database records to application models

All SQL queries use parameterized commands.

---

# Implemented Features

## Customer CRUD API

The following endpoints are available:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/{id}` | Get customer by id |
| POST | `/api/customers` | Create customer |
| PUT | `/api/customers/{id}` | Update customer |
| DELETE | `/api/customers/{id}` | Delete customer |

---

# Swagger Documentation

Swagger UI is available at:
http://localhost:3000/api-docs
  

Swagger provides:

- API documentation
- Request schemas
- Response schemas
- Interactive endpoint testing

---

# Validation

Request validation is implemented using:
  express-validator
  

Validation currently covers:

- Required first name
- Required last name
- Valid email format
- Maximum field lengths
- Active status validation

Example validation response:

```json
{
    "message": "Validation failed",
    "errors": [
        "Email must be valid"
    ]
}
```

# Error Handling

The API includes centralized error handling.

Application errors return consistent responses:

Example:
```json
{
    "message": "Customer not found"
}
```

# Configuration

Create a .env file in the project root.

```
Example:
PORT=3000

DB_SERVER=DESKTOP-QMAPL2M
DB_PORT=1433
DB_DATABASE=SimpleCustomerDb
DB_USER=customeradmin
DB_PASSWORD=password
```

# Running the Application
Install dependencies:
```
npm install
```

Start development mode:
```
npm run dev
```

The API will start:
```
http://localhost:3000
```

Swagger
```
http://localhost:3000/api-docs
```

# Future Enhancements

## Planned improvements:

Customer API
Pagination
Searching
Sorting
Filtering
Email uniqueness validation

## Security
JWT authentication
Role-based authorization

## Additional Features
Orders management
Products management
Categories management
Reporting endpoints
Logging
Automated testing
Docker support

