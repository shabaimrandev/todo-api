import type { Request, Response, NextFunction } from "express";
import * as todoService from './todo.service.ts';
import type { CreateTodoInput, UpdateTodoInput, ReplaceTodoInput } from './todo.schema.ts';

type TodoParams = { id: string };

export const getAll = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const todos = await todoService.getUserTodo(req.user!.userId);
        res.status(200).json({
            status: 'success',
            data: todos
        });
    } catch (error) {
        next(error);
    }
}

export const getOne = async (
    req: Request<TodoParams>,
    res: Response,
    next: NextFunction
) => {
    try {
        const todo = await todoService.getTodoById(req.params.id, req.user!.userId);
        res.status(200).json({
            status: "success",
            data: todo
        });
    } catch (error) {
        next(error);
    }
}

export const create = async (
    req: Request<{}, {}, CreateTodoInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const todo = await todoService.createTodo(req.user!.userId, req.body);
        res.status(201).json({
            status: "success",
            data: todo
        });
    } catch (error) {
        next(error);
    }
}

export const update = async (
    req: Request<TodoParams, {}, UpdateTodoInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const todo = await todoService.updateTodo(
            req.params.id,
            req.user!.userId,
            req.body
        );
        res.status(200).json({
            status: "success",
            data: todo
        });
    } catch (error) {
        next(error);
    }
}

export const replace = async (
    req: Request<TodoParams, {}, ReplaceTodoInput>,
    res: Response,
    next: NextFunction
) => {
    try {
        const todo = await todoService.replaceTodo(
            req.params.id,
            req.user!.userId,
            req.body
        );
        res.status(200).json({
            status: "success",
            data: todo
        });
    } catch (error) {
        next(error);
    }
}

export const remove = async (
    req: Request<TodoParams>,
    res: Response,
    next: NextFunction
) => {
    try {
        await todoService.deleteTodo(req.params.id, req.user!.userId);
        res.status(200).json({
            status: "success",
            message: "Todo deleted successfully"
        });
    } catch (error) {
        next(error);
    }
}
