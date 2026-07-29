import { z } from 'zod';

export const uploadRosterSchema = z
  .object({
    periodStart: z.coerce.date({
      message: 'periodStart must be a valid date.',
    }),
    periodEnd: z.coerce.date({ message: 'periodEnd must be a valid date.' }),
  })
  .refine((data) => data.periodEnd > data.periodStart, {
    message: 'periodEnd must be after periodStart.',
    path: ['periodEnd'],
  });
