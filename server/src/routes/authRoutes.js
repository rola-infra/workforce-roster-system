import express from 'express';
import {
  adminLogin,
  refreshAccessToken,
} from '../controllers/authController.js';

const router = express.Router();

router.route('/admin/login').post(adminLogin);
router.route('/refresh').post(refreshAccessToken);

export default router;
