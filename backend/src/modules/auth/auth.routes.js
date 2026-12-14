import { Router } from 'express';
import { authController } from './auth.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { loginSchema } from './auth.validation.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router = Router();
router.post('/login', validate(loginSchema), asyncHandler(authController.login));
router.post('/logout', authController.logout);
router.get('/me', authenticate, asyncHandler(authController.me));
export default router;
