import type { CreateTodoInput, ReplaceTodoInput, UpdateTodoInput } from "./todo.schema.ts";

import { db } from "../../db/index.ts";
import { eq, desc, and } from "drizzle-orm";
import { todos } from "../../db/schema.ts";
import { AppError } from "../../utils/AppError.ts";

export const getUserTodo = async (userId: string) => {
    return db
        .select()
        .from(todos)
        .where(eq(todos.userId, userId))
        .orderBy(desc(todos.createdAt));
}

export const getTodoById = async (id: string, userId: string) => {
    const [todo] = await db
        .select()
        .from(todos)
        .where(and(
            eq(todos.id, id),
            eq(todos.userId, userId),  
        ))
        .limit(1);
    if (!todo) throw new AppError("Todo not found", 404);
    
    return todo;
}

export const createTodo = async (userId: string, data: CreateTodoInput) => {
    const [newTodo] = await db
        .insert(todos)
        .values({
            userId,
            title: data.title,
            description: data.description,
            completed: data.completed
        })
        .returning(); // .returning() with no arguments returns every column from the todos table
    
    return newTodo;
}

export const updateTodo = async (id: string, userId: string, data: UpdateTodoInput) => {
    const [updatedTodo] = await db
        .update(todos)
        .set(data)
        .where(and(
            eq(todos.id, id),
            eq(todos.userId, userId)
        ))
        .returning();
    if (!updatedTodo) throw new AppError("Todo not found", 404);

    return updatedTodo;
}

export const replaceTodo = async (id: string, userId: string, data: ReplaceTodoInput) => {
    const [updatedTodo] = await db
        .update(todos)
        .set({
            title: data.title,
            description: data.description ?? null,
            completed: data.completed
        })
        .where(and(
            eq(todos.id, id),
            eq(todos.userId, userId)
        ))
        .returning();
    if (!updatedTodo) throw new AppError("Todo not found", 404);

    return updatedTodo;
}

export const deleteTodo = async (id: string, userId: string) => {
    const [deletedTodo] = await db
        .delete(todos)
        .where(and(
            eq(todos.id, id),
            eq(todos.userId, userId)
        ))
        .returning({ id: todos.id });
    if (!deletedTodo) throw new AppError("Todo not found", 404);
}
