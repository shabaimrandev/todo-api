import type { Request, Response } from "express";
import * as todoService from './todo.service.ts';
import type { CreateTodoInput, UpdateTodoInput, ReplaceTodoInput } from './todo.schema.ts';

type TodoParams = { id: string };

export const getAll = async (
    req: Request,
    res: Response
) => {
    const todos = await todoService.getUserTodo(req.user!.userId);
    res.status(200).json({
        status: 'success',
        data: todos
    });
}

export const getOne = async (
    req: Request<TodoParams>,
    res: Response
) => {
    const todo = await todoService.getTodoById(req.params.id, req.user!.userId);
    res.status(200).json({
        status: "success",
        data: todo
    });
}

export const create = async (
    req: Request<{}, {}, CreateTodoInput>,
    res: Response
) => {
    const todo = await todoService.createTodo(req.user!.userId, req.body);
    res.status(201).json({
        status: "success",
        data: todo
    });
}

export const update = async (
    req: Request<TodoParams, {}, UpdateTodoInput>,
    res: Response
) => {
    const todo = await todoService.updateTodo(
        req.params.id,
        req.user!.userId,
        req.body
    );
    res.status(200).json({
        status: "success",
        data: todo
    });
}

export const replace = async (
    req: Request<TodoParams, {}, ReplaceTodoInput>,
    res: Response
) => {
    const todo = await todoService.replaceTodo(
        req.params.id,
        req.user!.userId,
        req.body
    );
    res.status(200).json({
        status: "success",
        data: todo
    });
}

export const remove = async (
    req: Request<TodoParams>,
    res: Response
) => {
    await todoService.deleteTodo(req.params.id, req.user!.userId);
    res.status(200).json({
        status: "success",
        message: "Todo deleted successfully"
    });
}
