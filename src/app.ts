import express, { type Application } from 'express';
import authRoutes from './modules/auth/auth.route.ts';
import { errorHandler } from './middleware/errorHandler.ts';

const app: Application = express();

// Body Parser Middleware (Must come before routes!)
app.use(express.json());

// Mount Routes
app.use('/api/v1/auth', authRoutes);

// Error Handler (Catches errors passed via next(error))
app.use(errorHandler);

export default app;
