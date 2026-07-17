import { z } from 'zod';

export const adminLoginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'Username is required.')
    .max(50, 'Username must not exceed 50 characters.'),

  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const employeeLoginSchema = z.object({
  employeeId: z
    .string()
    .trim()
    .length(8, 'Employee ID must be exactly 8 characters.'),

  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().trim().min(1, 'Refresh token is required.'),
});
