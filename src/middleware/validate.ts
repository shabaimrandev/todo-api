import type { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";

export const validate = (schema: z.ZodObject) =>
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params
            });
            if (parsed.body !== undefined) req.body = parsed.body;
            return next();
        } catch (error) {
            if (error instanceof ZodError) {
                return res.status(400).json({
                    status: 'fail',
                    message: 'Validation failed',
                    errors: error.issues.map((e) => ({
                        field: e.path.slice(1).join('.') || 'body',
                        message: e.message
                    }))
                });
            }
            return next(error);
        }
    };
