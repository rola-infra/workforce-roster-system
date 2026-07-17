import bcrypt from 'bcryptjs';

import Employee from '../models/Employee.js';
import Grade from '../models/Grade.js';

import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';
import { generateTempPassword } from '../utils/generateTempPassword.js';

export const createEmployee = async (req, res, next) => {
  const { employeeId, name, email, grade } = req.body;

  const existingGrade = await Grade.findOne({
    gradeCode: grade,
  });

  if (!existingGrade) {
    return next(new AppError('Invalid grade.', 400));
  }

  const existingEmployee = await Employee.findOne({
    employeeId,
  });

  if (existingEmployee) {
    return next(new AppError('Employee ID already exists.', 400));
  }

  const existingEmail = await Employee.findOne({
    email,
  });

  if (existingEmail) {
    return next(new AppError('Email already exists.', 400));
  }

  const temporaryPassword = generateTempPassword();

  const passwordHash = await bcrypt.hash(temporaryPassword, 12);

  const newEmployee = await Employee.create({
    employeeId,
    name,
    email,
    grade,
    passwordHash,
  });

  sendResponse(res, 201, {
    employeeId: newEmployee.employeeId,
    name: newEmployee.name,
    email: newEmployee.email,
    grade: newEmployee.grade,
    emailVerified: newEmployee.emailVerified,
    temporaryPassword,
    createdAt: newEmployee.createdAt,
  });
};
