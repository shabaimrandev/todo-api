import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { type RegisterInput, type LoginInput } from "./auth.schema.ts";

import { eq } from "drizzle-orm";
import { db } from "../../db/index.ts";
import { users } from "../../db/schema.ts";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not set");

const isUniqueViolation = (err: unknown) => {
    const e = err as { code?: string; cause?: { code?: string } };
    return e.code === "23505" || e.cause?.code === "23505";
}

const signToken = (userId: string) => jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1d' });

export const registerUser = async (data: RegisterInput) => {
    const [existingUser] = await db.select({ id: users.id }).from(users).where(eq(users.email, data.email)).limit(1);
    if (existingUser) throw new Error('Email already in use');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Save user to DB
    const [newUser] = await db
        .insert(users)
        .values({ username: data.username, email: data.email, password: hashedPassword })
        .returning({ id: users.id, username: users.username, email: users.email })
        .catch((err) => {
            if (isUniqueViolation(err)) throw new Error('Email already in use');
            throw err;
        });

    // Generate JWT
    const token = signToken(newUser.id);

    return {
        user: newUser,
        token,
    }
}

export const loginUser = async (data: LoginInput) => {
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email))
        .limit(1);
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const token = signToken(user.id);

    return { token };
}
