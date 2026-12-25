import type { Request, Response } from "express";
import * as authService from './auth.service.ts';
import type { RegisterInput, LoginInput, RefreshTokenInput } from "./auth.schema.ts";

export const register = async (
    req: Request<{}, {}, RegisterInput>,
    res: Response
) => {
    const result = await authService.registerUser(req.body);
    res.status(201).json({
        status: 'success',
        data: result
    });
}

export const login = async (
    req: Request<{}, {}, LoginInput>,
    res: Response
) => {
    const result = await authService.loginUser(req.body);
    res.status(200).json({
        status: 'success',
        data: result
    });
}

export const refresh = async (
    req: Request<{}, {}, RefreshTokenInput>,
    res: Response
) => {
    const tokens = await authService.refreshUserToken(req.body.refreshToken);
    res.status(200).json({
        status: 'success',
        data: tokens
    });
}

export const logout = async (
    req: Request<{}, {}, RefreshTokenInput>,
    res: Response
) => {
    await authService.logoutUser(req.body.refreshToken);
    res.status(200).json({
        status: 'success',
        message: 'Logged out successfully'
    });
}
