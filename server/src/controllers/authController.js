import Admin from '../models/Admin.js';
import AppError from '../utils/AppError.js';
import sendResponse from '../utils/sendResponse.js';
import Employee from '../models/Employee.js';

import { generateToken, verifyToken } from '../utils/tokenUtils.js';

export const adminLogin = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return next(new AppError('please provide username and password', 400));
  }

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

  if (!employeeId || !password) {
    return next(new AppError('please provide employeeId and password', 400));
  }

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
  if (!refreshToken) {
    return next(new AppError('Please provide a refresh token', 400));
  }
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
