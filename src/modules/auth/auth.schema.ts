import { z } from "zod";

const emailSchema = z.string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Please provide a valid email address" }));

const usernameSchema = z.string()
    .trim()
    .min(3, { error: "Username must be at least 3 characters" })
    .max(20, { error: "Username cannot exceed 20 characters" });

const registerPasswordSchema = z.string()
    .min(8, { error: "Password must be at least 8 characters" })
    .max(72, { error: "Password cannot exceed 72 characters" })
    .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { error: "Password must contain at least one number" });

export const registerSchema = z.object({
    body: z.object({
        username: usernameSchema,
        email: emailSchema,
        password: registerPasswordSchema
    })
});

export const loginSchema = z.object({
    body: z.object({
        email: emailSchema,
        password: z.string().min(1, {
            error: "Password is required"
        })
    })
});

export const refreshTokenSchema = z.object({
    body: z.object({
        refreshToken: z.string({ error: "Refresh token is required" }).min(1, 'Refresh token is required')
    })
});

export type RegisterInput = z.infer<typeof registerSchema>["body"];
export type LoginInput = z.infer<typeof loginSchema>["body"];
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>["body"];
