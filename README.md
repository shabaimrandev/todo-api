# Todo API

A RESTful API for authentication and todo management, built with Node.js, Express 5, TypeScript, PostgreSQL, and Drizzle ORM.

## Features

- User registration and login
- Access and refresh JWT authentication
- Refresh-token rotation and logout
- Create, retrieve, update, replace, and delete todos
- Request validation with Zod
- PostgreSQL persistence through Drizzle ORM
- Consistent API success and error responses
- Type-safe TypeScript development

## Technologies

- Node.js 24+
- Express 5
- TypeScript
- PostgreSQL
- Drizzle ORM
- Zod
- JSON Web Tokens
- bcrypt
- pnpm

## Getting Started

### Prerequisites

- Node.js 24 or later
- pnpm
- A PostgreSQL database

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project:

   ```bash
   cd todo-api
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Create .env:

   ```bash
   DATABASE_URL=postgresql://<user>:<password>@<host>/<database>
   ```

5. Create .env.local:

   ```bash
   PORT=5000
   ACCESS_SECRET=<secure-access-token-secret>
   REFRESH_SECRET=<secure-refresh-token-secret>
   ```

6. Apply the database migrations:

   ```bash
   pnpm exec drizzle-kit migrate
   ```

7. Start the development server:

   ```bash
   pnpm dev
   ```

The API will be available at `http://localhost:5000`.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server with environment files and automatic restarts. |
| `pnpm start` | Start the application. |
| `pnpm typecheck` | Check TypeScript types. |
| `pnpm test` | Run the Node.js test runner. |
| `pnpm exec drizzle-kit migrate` | Apply pending database migrations. |
| `pnpm exec drizzle-kit generate` | Generate migrations from schema changes. |
| `pnpm exec drizzle-kit studio` | Open Drizzle Studio. |

## API Base URL

   ```bash
   http://localhost:5000/api/v1
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |

## Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Log in |
| POST | `/auth/refresh-token` | Generate a new access and refresh token pair |
| POST | `/auth/logout` | Revoke a refresh token |

## Todo Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get a todo by ID |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/:id` | Update selected todo fields |
| PUT | `/todos/:id` | Replace a todo |
| DELETE | `/todos/:id` | Delete a todo |

### Response Format

1. Successful responses use:

   ```bash
      {
         "status": "success",
         "data": {}
      }
   ```

2. Operational errors use:

   ```bash
      {
         "status": "fail",
         "message": "Error description"
      }
   ```

3. Unexpected server errors use:

   ```bash
      {
         "status": "error",
         "message": "Internal server error"
      }
   ```

## License

ISC
