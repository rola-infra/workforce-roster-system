import { rateLimit } from 'express-rate-limit';

export const ipLimiter = rateLimit({});

export const accountLimiter = rateLimit({});
