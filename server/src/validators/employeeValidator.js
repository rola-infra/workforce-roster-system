import { z } from 'zod';

export const createEmployeeSchema = z.object({
  employeeId: z
    .string()
    .trim()
    .length(8, 'Employee ID must be exactly 8 characters.'),

  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must not exceed 100 characters.'),

  email: z.email('Please provide a valid email address.'),

  grade: z
    .string()
    .trim()
    .min(2, 'Grade is required.')
    .max(10, 'Grade must not exceed 10 characters.'),
});

export const forceResetPasswordSchema = z.object({
  employeeId: z
    .string()
    .trim()
    .length(8, 'Employee ID must be exactly 8 characters.'),
});
