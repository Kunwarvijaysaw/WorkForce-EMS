import { Router } from 'express';
import { departmentController } from './department.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorize } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { departmentSchema } from './department.validation.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router = Router();
router.use(authenticate);
router.get('/', asyncHandler(departmentController.list));
router.post('/', authorize('ADMIN', 'HR'), validate(departmentSchema), asyncHandler(departmentController.create));
router.put('/:id', authorize('ADMIN', 'HR'), asyncHandler(departmentController.update));
router.delete('/:id', authorize('ADMIN'), asyncHandler(departmentController.remove));
export default router;
