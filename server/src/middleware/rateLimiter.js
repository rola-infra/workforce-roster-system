import { rateLimit } from 'express-rate-limit';
import AppError from '../utils/AppError.js';

export const ipLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skipSuccessfulRequests: true,
  handler: (req, res, next) => {
    next(
      new AppError(
        'Too many requests from this IP. Please try again in 15 minutes.',
        429,
      ),
    );
  },
});

export const adminAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  keyGenerator: (req) => req.body.username,
  skipSuccessfulRequests: true,
  handler: (req, res, next) => {
    next(
      new AppError(
        'Too many failed login attempts. Please try again in 15 minutes.',
        429,
      ),
    );
  },
});

export const employeeAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  keyGenerator: (req) => req.body.employeeId,
  skipSuccessfulRequests: true,
  handler: (req, res, next) => {
    next(
      new AppError(
        'Too many failed login attempts. Please try again in 15 minutes.',
        429,
      ),
    );
  },
});
