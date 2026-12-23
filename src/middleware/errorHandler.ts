import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.ts";

export const errorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ status: "fail", message: err.message });
    }

    console.error(err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
}
