import express from 'express';
import { protect, restrictTo } from '../middleware/authenticate.js';
import { upload } from '../middleware/upload.js';
import { validate } from '../middleware/validate.js';
import { uploadRoster } from '../controllers/rosterController.js';
import { uploadRosterSchema } from '../validators/rosterValidator.js';

const router = express.Router();

router
  .route('/upload')
  .post(
    protect,
    restrictTo('admin'),
    upload.single('file'),
    validate(uploadRosterSchema),
    uploadRoster,
  );

export default router;
