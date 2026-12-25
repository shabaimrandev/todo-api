import { z } from 'zod';

const todoBodySchema = z.object({
    title: z
        .string({ error: "Title is required" })
        .trim()
        .min(1, { error: "Title cannot be empty" })
        .max(100, { error: "Title is too long" }),
    
    description: z
        .string({ error: "Description must be text" })
        .trim()
        .max(500, { error: "Description is too long" })
        .transform((val) => (val === '' ? null : val))
        .optional(), // returns "null" if empty string
    
    completed: z
        .boolean({ error: "Completed must be a boolean" })
        .default(false)
});

export const todoParamsSchema = z.object({
    params: z.object({
        id: z.uuid({ error: "Invalid todo ID" })
    })
});

export const createTodoSchema = z.object({
    body: todoBodySchema
});

export const replaceTodoSchema = z.object({
    params: todoParamsSchema.shape.params,
    body: todoBodySchema
});

export const updateTodoSchema = z.object({
    params: todoParamsSchema.shape.params,
    body: todoBodySchema
        .extend({
            completed: z.boolean({ error: "Completed must be a boolean" })
        })
        .partial()
        .refine((body) => Object.keys(body).length > 0, { error: "Nothing to update" })
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>["body"];
export type ReplaceTodoInput = z.infer<typeof replaceTodoSchema>["body"];
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>["body"];
