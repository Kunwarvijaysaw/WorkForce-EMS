import { z } from 'zod';

export const departmentSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    description: z.string().trim().max(500).optional().default(''),
    isActive: z.boolean().optional().default(true)
  }),
  query: z.object({}),
  params: z.object({})
});
