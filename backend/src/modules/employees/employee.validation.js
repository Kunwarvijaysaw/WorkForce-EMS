import { z } from 'zod';

const employeeFields = {
  employeeId: z.string().trim().min(2).max(20),
  firstName: z.string().trim().min(1).max(60),
  lastName: z.string().trim().min(1).max(60),
  email: z.string().email().transform((v) => v.toLowerCase()),
  phone: z.string().trim().min(7).max(20),
  department: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid department ID'),
  designation: z.string().trim().min(2).max(100),
  salary: z.coerce.number().min(0),
  joiningDate: z.coerce.date(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'ON_LEAVE']).default('ACTIVE')
};

export const createEmployeeSchema = z.object({
  body: z.object(employeeFields),
  query: z.object({}),
  params: z.object({})
});
export const updateEmployeeSchema = z.object({
  body: z.object(Object.fromEntries(Object.entries(employeeFields).map(([k, v]) => [k, v.optional()]))).partial(),
  query: z.object({}),
  params: z.object({ id: z.string().regex(/^[0-9a-fA-F]{24}$/) })
});
