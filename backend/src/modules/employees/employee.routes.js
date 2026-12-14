import { Router } from 'express';
import { employeeController } from './employee.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorize } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { createEmployeeSchema, updateEmployeeSchema } from './employee.validation.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router = Router();
router.use(authenticate);
router.get('/', asyncHandler(employeeController.list));
router.get('/:id', asyncHandler(employeeController.get));
router.post('/', authorize('ADMIN', 'HR'), validate(createEmployeeSchema), asyncHandler(employeeController.create));
router.put('/:id', authorize('ADMIN', 'HR'), validate(updateEmployeeSchema), asyncHandler(employeeController.update));
router.delete('/:id', authorize('ADMIN'), asyncHandler(employeeController.remove));
export default router;
