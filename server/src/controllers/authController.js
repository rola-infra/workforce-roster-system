import crypto from 'crypto';
import Admin from '../models/Admin.js';
import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';
import Employee from '../models/Employee.js';
import { generateToken, verifyToken } from '../utils/tokenUtils.js';
import EmailVerificationToken from '../models/EmailVerificationToken.js';
import { generatePasswordResetToken } from '../utils/generatePasswordResetToken.js';
import PasswordResetToken from '../models/PasswordResetToken.js';
import { sendEmail } from '../utils/sendEmail.js';

export const adminLogin = async (req, res, next) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin || !(await admin.correctPassword(password))) {
    return next(new AppError('Incorrect username or password!', 401));
  }
  const accessToken = generateToken(
    { id: admin._id, actorType: 'admin' },
    process.env.JWT_SECRET,
    process.env.JWT_EXPIRES_IN,
  );

  const refreshToken = generateToken(
    { id: admin._id, actorType: 'admin' },
    process.env.JWT_REFRESH_SECRET,
    process.env.JWT_REFRESH_EXPIRES_IN,
  );

  sendResponse(res, 200, {
    admin: { username: admin.username },
    tokens: {
      accessToken,
      refreshToken,
    },
  });
};

export const employeeLogin = async (req, res, next) => {
  const { employeeId, password } = req.body;

  const employee = await Employee.findOne({ employeeId });
  if (!employee || !(await employee.correctPassword(password))) {
    return next(new AppError('Incorrect employeeId or password!', 401));
  }
  const accessToken = generateToken(
    { id: employee._id, actorType: 'employee' },
    process.env.JWT_SECRET,
    process.env.JWT_EXPIRES_IN,
  );

  const refreshToken = generateToken(
    { id: employee._id, actorType: 'employee' },
    process.env.JWT_REFRESH_SECRET,
    process.env.JWT_REFRESH_EXPIRES_IN,
  );

  sendResponse(res, 200, {
    employee: {
      employeeId: employee.employeeId,
      name: employee.name,
      grade: employee.grade,
      email: employee.email,
    },

    tokens: {
      accessToken,
      refreshToken,
    },
  });
};

export const refreshAccessToken = async (req, res, next) => {
  const { refreshToken } = req.body;

  const decoded = verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET);
  const newAccessToken = generateToken(
    { id: decoded.id, actorType: decoded.actorType },
    process.env.JWT_SECRET,
    process.env.JWT_EXPIRES_IN,
  );
  sendResponse(res, 200, {
    accessToken: newAccessToken,
  });
};

export const verifyEmail = async (req, res, next) => {
  const { token } = req.body;

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

  const verificationToken = await EmailVerificationToken.findOne({
    tokenHash,
    usedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (!verificationToken) {
    return next(new AppError('Invalid or expired verification token.', 400));
  }

  const employee = await Employee.findOne({
    employeeId: verificationToken.employeeId,
  });

  if (!employee) {
    return next(new AppError('Employee not found.', 404));
  }

  if (employee.emailVerified) {
    return next(new AppError('Email is already verified.', 400));
  }

  employee.emailVerified = true;
  await employee.save();

  verificationToken.usedAt = new Date();
  await verificationToken.save();

  sendResponse(res, 200, {
    message: 'Email verified',
    emailVerified: true,
  });
};

export const forgotPassword = async (req, res, next) => {
  const { employeeId } = req.body;

  const employee = await Employee.findOne({ employeeId });

  if (!employee) {
    return sendResponse(res, 200, {
      message: 'If this account exists, a reset link has been sent.',
    });
  }

  if (!employee.emailVerified) {
    return next(
      new AppError(
        'Please verify your email before resetting your password.',
        400,
      ),
    );
  }

  await PasswordResetToken.deleteMany({ employeeId });

  const { rawToken } = await generatePasswordResetToken(employeeId);

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${rawToken}`;

  try {
    await sendEmail({
      to: employee.email,
      subject: 'Reset Your Password',
      text: `Click the link below to reset your password:

${resetUrl}

This link expires in 20 minutes.`,
    });
  } catch (err) {
    return next(
      new AppError(
        'Failed to send password reset email. Please try again later.',
        500,
      ),
    );
  }

  sendResponse(res, 200, {
    message: 'If this account exists, a reset link has been sent.',
  });
};

export const resetPassword = async (req, res, next) => {
  const { token, newPassword } = req.body;

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

  const resetToken = await PasswordResetToken.findOne({
    tokenHash,
    usedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (!resetToken) {
    return next(new AppError('Reset token is invalid or expired', 400));
  }

  const employee = await Employee.findOne({
    employeeId: resetToken.employeeId,
  });

  if (!employee) {
    return next(new AppError('Employee not found.', 404));
  }

  employee.passwordHash = newPassword;
  await employee.save();

  resetToken.usedAt = new Date();
  await resetToken.save();

  sendResponse(res, 200, {
    message: 'Password updated successfully',
  });
};
