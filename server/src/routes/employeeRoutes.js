import express from 'express';
import { protect, restrictTo } from '../middleware/authenticate.js';
import {
  createEmployee,
  forceResetPassword,
} from '../controllers/employeeController.js';
import { validate } from '../middleware/validate.js';
import {
  createEmployeeSchema,
  forceResetPasswordSchema,
} from '../validators/employeeValidator.js';

const router = express.Router();

router.use(protect);
router.use(restrictTo('admin'));

router.route('/').post(validate(createEmployeeSchema), createEmployee);

router
  .route('/:employeeId/force-reset')
  .post(validate(forceResetPasswordSchema, 'params'), forceResetPassword);

export default router;
