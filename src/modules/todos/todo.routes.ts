import { Router } from "express";
import { validate } from "../../middleware/validate.ts";
import * as todoController from './todo.controller.ts';
import { todoParamsSchema, createTodoSchema, updateTodoSchema, replaceTodoSchema } from "./todo.schema.ts";

const router = Router();

router.get('/', todoController.getAll);
router.post('/', validate(createTodoSchema), todoController.create);

router.get('/:id', validate(todoParamsSchema), todoController.getOne);
router.patch('/:id', validate(updateTodoSchema), todoController.update);
router.put('/:id', validate(replaceTodoSchema), todoController.replace);
router.delete('/:id', validate(todoParamsSchema), todoController.remove);

export default router;
