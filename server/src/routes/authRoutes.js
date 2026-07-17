import express from 'express';
import {
  adminLogin,
  employeeLogin,
  refreshAccessToken,
} from '../controllers/authController.js';
import {
  ipLimiter,
  adminAccountLimiter,
  employeeAccountLimiter,
} from '../middleware/rateLimiter.js';

import { validate } from '../middleware/validate.js';

import {
  adminLoginSchema,
  employeeLoginSchema,
  refreshTokenSchema,
} from '../validators/authValidator.js';

const router = express.Router();

router
  .route('/admin/login')
  .post(ipLimiter, validate(adminLoginSchema), adminAccountLimiter, adminLogin);

router
  .route('/employee/login')
  .post(
    ipLimiter,
    validate(employeeLoginSchema),
    employeeAccountLimiter,
    employeeLogin,
  );
router.route('/refresh').post(validate(refreshTokenSchema), refreshAccessToken);

export default router;
