import mongoose from 'mongoose';
import { z } from 'zod';

export const createGradeSchema = z.object({
  gradeCode: z
    .string()
    .trim()
    .min(2, 'Grade code must be at least 2 characters.')
    .max(10, 'Grade code must not exceed 10 characters.'),
});

export const updateGradeSchema = z.object({
  gradeCode: z
    .string()
    .trim()
    .min(2, 'Grade code must be at least 2 characters.')
    .max(10, 'Grade code must not exceed 10 characters.'),
});

export const idParamSchema = z.object({
  id: z.string().refine((id) => mongoose.Types.ObjectId.isValid(id), {
    message: 'Invalid MongoDB ObjectId.',
  }),
});
