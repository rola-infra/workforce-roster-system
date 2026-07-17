import AppError from '../utils/AppError.js';
import { verifyToken } from '../utils/tokenUtils.js';
import Admin from '../models/Admin.js';
import Employee from '../models/Employee.js';

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in.', 401));
  }

  const decoded = verifyToken(token, process.env.JWT_SECRET);

  let currentUser;

  if (decoded.actorType === 'admin') {
    currentUser = await Admin.findById(decoded.id);
  } else if (decoded.actorType === 'employee') {
    currentUser = await Employee.findById(decoded.id);
  } else {
    return next(new AppError('Invalid actor type.', 401));
  }

  if (!currentUser) {
    return next(new AppError('User no longer exists.', 401));
  }

  req.user = currentUser;
  req.actorType = decoded.actorType;

  next();
};

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.actorType)) {
      return next(
        new AppError('You do not have permission to perform this action.', 403),
      );
    }

    next();
  };
};
