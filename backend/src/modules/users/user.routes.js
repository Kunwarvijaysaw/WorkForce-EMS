import { Router } from 'express';
import { z } from 'zod';
import { userController } from './user.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorize } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router = Router();
const createUserSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().email(),
    password: z.string().min(10).max(72),
    role: z.enum(['ADMIN', 'HR']).default('HR')
  }),
  query: z.object({}),
  params: z.object({})
});
router.use(authenticate, authorize('ADMIN'));
router.get('/', asyncHandler(userController.list));
router.post('/', validate(createUserSchema), asyncHandler(userController.create));
export default router;
