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

const router = express.Router();

router.route('/admin/login').post(ipLimiter, adminAccountLimiter, adminLogin);
router
  .route('/employee/login')
  .post(ipLimiter, employeeAccountLimiter, employeeLogin);
router.route('/refresh').post(refreshAccessToken);

export default router;
