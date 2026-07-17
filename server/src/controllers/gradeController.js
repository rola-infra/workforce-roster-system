import AppError from '../utils/AppError.js';
import Grade from '../models/Grade.js';
import sendResponse from '../utils/sendResponse.js';

export const createGrade = async (req, res, next) => {
  const { gradeCode } = req.body;

  const existingGrade = await Grade.findOne({ gradeCode });

  if (existingGrade) {
    return next(new AppError('Grade already exists.', 400));
  }

  const newGrade = await Grade.create({ gradeCode });

  sendResponse(res, 201, {
    grade: newGrade,
  });
};

export const getAllGrades = async (req, res, next) => {
  const allGrades = await Grade.find();

  sendResponse(res, 200, {
    results: allGrades.length,
    grades: allGrades,
  });
};

export const getGradeById = async (req, res, next) => {
  const { id } = req.params;

  const grade = await Grade.findById(id);

  if (!grade) {
    return next(new AppError('Grade not found.', 404));
  }

  sendResponse(res, 200, {
    grade,
  });
};

export const updateGradeById = async (req, res, next) => {
  const { id } = req.params;
  const { gradeCode } = req.body;

  const existingGrade = await Grade.findOne({
    gradeCode,
    _id: { $ne: req.params.id },
  });

  if (existingGrade) {
    return next(new AppError('Grade already exists.', 400));
  }

  const updatedGrade = await Grade.findByIdAndUpdate(
    id,
    { gradeCode },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedGrade) {
    return next(new AppError('Grade not found.', 404));
  }

  sendResponse(res, 200, {
    grade: updatedGrade,
  });
};

export const deleteGradeById = async (req, res, next) => {
  const { id } = req.params;

  const deletedGrade = await Grade.findByIdAndDelete(id);

  if (!deletedGrade) {
    return next(new AppError('Grade not found.', 404));
  }

  sendResponse(res, 200, {
    message: 'Grade deleted successfully.',
  });
};
