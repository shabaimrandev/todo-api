# Todo API

A RESTful API for managing todo tasks, built with Node.js, Express 5, and TypeScript.

## Features

- Create a new todo.
- Retrieve all todos.
- Retrieve a single todo by ID.
- Update an existing todo.
- Delete a todo.
- Type-safe development with TypeScript.
- RESTful API endpoints.

## Technologies

- Node.js
- Express 5
- TypeScript
- pnpm

## Getting Started

### Prerequisites

- Node.js 24 or later
- pnpm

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

4. Start the development server:

   ```bash
   pnpm dev
   ```

The API will be available at `http://localhost:5000`.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server with automatic restarts. |
| `pnpm start` | Start the application. |
| `pnpm typecheck` | Check TypeScript types. |
| `pnpm test` | Run tests. |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get a todo by ID |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

## License

ISC
