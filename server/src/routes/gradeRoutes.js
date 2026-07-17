import express from 'express';
import { protect, restrictTo } from '../middleware/authenticate.js';
import {
  createGrade,
  getAllGrades,
  getGradeById,
  updateGradeById,
  deleteGradeById,
} from '../controllers/gradeController.js';
import { validate } from '../middleware/validate.js';
import {
  createGradeSchema,
  idParamSchema,
  updateGradeSchema,
} from '../validators/gradeValidator.js';

const router = express.Router();

router.use(protect);
router.use(restrictTo('admin'));

router
  .route('/')
  .post(validate(createGradeSchema), createGrade)
  .get(getAllGrades);

router
  .route('/:id')
  .get(validate(idParamSchema, 'params'), getGradeById)
  .put(
    validate(idParamSchema, 'params'),
    validate(updateGradeSchema),
    updateGradeById,
  )
  .delete(validate(idParamSchema, 'params'), deleteGradeById);

export default router;
