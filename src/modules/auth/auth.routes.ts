import { Router } from "express";
import { validate } from "../../middleware/validate.ts";
import * as authController from './auth.controller.ts';
import { registerSchema, loginSchema, refreshTokenSchema } from "./auth.schema.ts";

const router = Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh-token', validate(refreshTokenSchema), authController.refresh);
router.post('/logout', validate(refreshTokenSchema), authController.logout);

export default router;
