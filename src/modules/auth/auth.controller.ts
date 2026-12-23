import type { Request, Response, NextFunction } from "express";
import * as authService from './auth.service.ts';
import type { RegisterInput, LoginInput, RefreshTokenInput } from "./auth.schema.ts";

export const register = async (
    req: Request<{}, {}, RegisterInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await authService.registerUser(req.body);
        res.status(201).json({
            status: 'success',
            data: result
        });
    } catch (error) {
        next(error); // Passes error to src/middlware/errorHandler
    }
}

export const login = async (
    req: Request<{}, {}, LoginInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await authService.loginUser(req.body);
        res.status(200).json({
            status: 'success',
            data: result
        });
    } catch (error) {
        next(error);
    }
}

export const refresh = async (
    req: Request<{}, {}, RefreshTokenInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const tokens = await authService.refreshUserToken(req.body.refreshToken);
        res.status(200).json({
            status: 'success',
            data: tokens
        });
    } catch (error) {
        next(error);
    }
}

export const logout = async (
    req: Request<{}, {}, RefreshTokenInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        await authService.logoutUser(req.body.refreshToken);
        res.status(200).json({
            status: 'success',
            message: 'Logged out successfully'
        });
    } catch (error) {
        next(error);
    }
}
