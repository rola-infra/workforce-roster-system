import express from 'express';
import {
  adminLogin,
  employeeLogin,
  refreshAccessToken,
  verifyEmail,
  forgotPassword,
  resetPassword,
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
  verifyEmailSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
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

router.route('/verify-email').post(validate(verifyEmailSchema), verifyEmail);

router
  .route('/forgot-password')
  .post(validate(forgotPasswordSchema), forgotPassword);

router
  .route('/reset-password')
  .post(validate(resetPasswordSchema), resetPassword);

router.route('/refresh').post(validate(refreshTokenSchema), refreshAccessToken);

export default router;
