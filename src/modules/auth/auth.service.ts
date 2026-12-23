import bcrypt from "bcrypt";
import crypto from 'node:crypto';
import jwt from "jsonwebtoken";
import type {  RegisterInput, LoginInput } from "./auth.schema.ts";
import { AppError } from "../../utils/AppError.ts";

import { and, eq, gt } from "drizzle-orm";
import { db } from "../../db/index.ts";
import { users, refreshTokens } from "../../db/schema.ts";

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;
if (!ACCESS_SECRET || !REFRESH_SECRET) throw new Error("Missing JWT secrets");

export function hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
}

type DbOrTx = Pick<typeof db, "insert">;
export const generateAndSaveTokens = async (userId: string, executor: DbOrTx = db) => {
    const accessToken = jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: '15m' });
    
    // Including a random jti ensures uniqueness even if generated in the same second
    const refreshToken = jwt.sign(
        { userId, jti: crypto.randomUUID() },
        REFRESH_SECRET,
        { expiresIn: '7d' }
    );

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await executor
        .insert(refreshTokens)
        .values({
            userId,
            tokenHash: hashToken(refreshToken),
            expiresAt
        });

    return { accessToken, refreshToken };
}

const isUniqueViolation = (err: unknown) => {
    const e = err as { code?: string; cause?: { code?: string } };
    return e.code === "23505" || e.cause?.code === "23505";
}

export const registerUser = async (data: RegisterInput) => {
    const [existingUser] = await db.select({ id: users.id }).from(users).where(eq(users.email, data.email)).limit(1);
    if (existingUser) throw new AppError('Email already in use', 409);

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const [newUser] = await db
        .insert(users)
        .values({
            username: data.username,
            email: data.email,
            password: hashedPassword
        })
        .returning({ id: users.id, username: users.username, email: users.email })
        .catch((err) => {
            if (isUniqueViolation(err)) throw new AppError('Email already in use', 409);
            throw err;
        });

    const tokens = await generateAndSaveTokens(newUser.id);

    return {
        user: newUser,
        tokens,
    }
}

export const loginUser = async (data: LoginInput) => {
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email))
        .limit(1);
    if (!user) throw new AppError('Invalid credentials', 401);

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new AppError('Invalid credentials', 401);

    const tokens = await generateAndSaveTokens(user.id);
    const { password: _, ...safeUser } = user;

    return {
        user: safeUser,
        tokens
    };
}

export const refreshUserToken = async (token: string) => {
    try {
        jwt.verify(token, REFRESH_SECRET);
    } catch {
        throw new AppError('Invalid refresh token', 401);
    }
    
    return db.transaction(async (tx) => {
        // Atomic: only one concurrent request can consume the token
        const [used] = await tx
            .delete(refreshTokens)
            .where(and(
                eq(refreshTokens.tokenHash, hashToken(token)),
                gt(refreshTokens.expiresAt, new Date())
            ))
            .returning({ userId: refreshTokens.userId });
        if (!used) throw new AppError('Invalid refresh token', 401);

        return generateAndSaveTokens(used.userId, tx);
    });
}

export const logoutUser = async (token: string) => {
    await db.delete(refreshTokens).where(eq(refreshTokens.tokenHash, hashToken(token)));
}
