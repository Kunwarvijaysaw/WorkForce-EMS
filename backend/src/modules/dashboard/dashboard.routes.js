import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { employeeService } from '../employees/employee.service.js';

const router = Router();
router.use(authenticate);
router.get('/stats', asyncHandler(async (req, res) => {
  res.json({ success: true, data: await employeeService.stats() });
}));
export default router;
