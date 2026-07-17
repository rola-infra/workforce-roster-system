import express from 'express';
import { protect, restrictTo } from '../middleware/authenticate.js';
import { createEmployee } from '../controllers/employeeController.js';
import { validate } from '../middleware/validate.js';
import { createEmployeeSchema } from '../validators/employeeValidator.js';

const router = express.Router();

router.use(protect);
router.use(restrictTo('admin'));

router.route('/').post(validate(createEmployeeSchema), createEmployee);

export default router;
