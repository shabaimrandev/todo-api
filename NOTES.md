# Notes

Useful notes compilation.

## Contents

- auth.schema.ts (Validation & Types): Define your Zod validation rules here and infer the TypeScript types directly from them so you never have to write duplicate interfaces.
- auth.service.ts (Business Logic): This file handles database interactions, password hashing, and token generation. It knows nothing about req or res.
- auth.controller.ts (HTTP Request/Response Handling): The controller extracts data from req, passes it to the service, and formats the HTTP response.
- auth.route.ts (Endpoints & Middleware): Connect your URLs to your Zod validation middleware and controllers.

***

- app.use(express.json());
- z.object();
- z.infer();

## Definitions

- Tell Express to automatically parse incoming JSON request bodies because a POST request reads data from req.body
- Defines the runtime validation
- Derives a TypeScript type alias from a schema
