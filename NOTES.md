# Notes

Useful notes compilation.

## Contents

- auth.schema.ts (Validation & Types): Define your Zod validation rules here and infer the TypeScript types directly from them so you never have to write duplicate interfaces.
- auth.service.ts (Business Logic): This file handles database interactions, password hashing, and token generation. It knows nothing about req or res.
- auth.controller.ts (HTTP Request/Response Handling): The controller extracts data from req, passes it to the service, and formats the HTTP response.
- auth.route.ts (Endpoints & Middleware): Connect your URLs to your Zod validation middleware and controllers.
***
- (Drizzle ORM) => id: (left side): how you access the field in your code.
- (Drizzle ORM) => 'id' / 'user_id' (inside the function): the real column name in Postgres, which is what shows up in the SQL and migrations.

***

- app.use(express.json());
- z.object();
- z.infer();
- const [storedToken] = await db.select()
- const { password: _, ...safeUser } = user;
- import { Router, type Request, type Response, type NextFunction } from "express";
- export default router;
- import express, { Application, Request, Response, NextFunction } from 'express';
- import crypto from 'crypto';

## Definitions

- Tell Express to automatically parse incoming JSON request bodies because a POST request reads data from req.body
- Defines the runtime validation
- Derives a TypeScript type alias from a schema
- db.select() always returns an array, so destructuring [storedToken] grabs the first item (or undefined if not found).
- This JavaScript snippet uses object destructuring with the rest operator (...) to create a shallow copy of the user object while excluding the password property.
- Router is a runtime function used to create router instances, while Request, Response, and NextFunction are TypeScript-only types used purely for type checking.
- Exports the single router object (and all the routes attached to it) as the primary export of that file. You can name it whatever you want when importing. Because your file uses export default router;, JavaScript and TypeScript treat router as the single "primary" export of that module. When another file imports a default export, it doesn't look for a specific variable name—it just grabs whatever was marked as default and assigns it to the new variable name you choose.
- import express: This is the default import. It brings in the main Express function, which you call (e.g., const app = express()) to create your server instance and configure middleware or routes. + { Application, Request, Response, NextFunction }: These are named TypeScript type imports. They do not run any code; instead, they give your editor autocomplete and error-checking so you don't accidentally use wrong properties or methods.
- Loads Node.js's built-in cryptographic module in ES modules (ESM), though 'node:crypto' is now the preferred specifier to explicitly signal a built-in module.

## Extras
![How Express's Request Generic Works](screenshots/how-express-request-generic-works.png)

***

![Why the .d.ts file](screenshots/why-the-.d.ts-file.png)

