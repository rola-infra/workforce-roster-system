import Employee from '../models/Employee.js';
import Grade from '../models/Grade.js';

import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';
import { generateTempPassword } from '../utils/generateTempPassword.js';
import { generateVerificationToken } from '../utils/generateVerificationToken.js';
import { sendEmail } from '../utils/sendEmail.js';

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

  const newEmployee = await Employee.create({
    employeeId,
    name,
    email,
    grade,
    passwordHash: temporaryPassword,
  });

  let emailSent = false;

  try {
    const verificationToken = await generateVerificationToken(employeeId);
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;

    await sendEmail({
      to: email,
      subject: 'Verify your email',
      text: `Welcome to Workforce Roster!

Please verify your email by clicking the link below:

${verificationUrl}

This verification link expires in 24 hours.`,
    });

    emailSent = true;
  } catch (error) {
    console.error('Failed to send verification email:', error.message);
  }

  sendResponse(res, 201, {
    employeeId: newEmployee.employeeId,
    name: newEmployee.name,
    email: newEmployee.email,
    grade: newEmployee.grade,
    emailVerified: newEmployee.emailVerified,
    temporaryPassword,
    createdAt: newEmployee.createdAt,
    emailSent,
  });
};

export const forceResetPassword = async (req, res, next) => {
  const { employeeId } = req.params;

  const employee = await Employee.findOne({ employeeId });

  if (!employee) {
    return next(new AppError('Employee not found', 404));
  }

  const temporaryPassword = generateTempPassword();

  employee.passwordHash = temporaryPassword;
  await employee.save();

  sendResponse(res, 200, {
    employeeId: employee.employeeId,
    temporaryPassword,
  });
};
