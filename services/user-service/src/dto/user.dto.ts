import { z } from 'zod';
export const createUserCommandSchema = z.object({
  aggregateId: z.string().min(1).optional(),
  actorId: z.string().min(1).optional(),
  vehicleType: z.enum(['AUTO', 'TWO_WHEELER', 'TRUCK']).optional(),
  locale: z.string().default('en-IN'),
  idempotencyKey: z.string().min(8).optional(),
  payload: z.record(z.string(), z.unknown()).default({})
});
export const updateUserCommandSchema = createUserCommandSchema.partial().extend({ status: z.enum(['received', 'validated', 'processing', 'completed', 'failed']).optional() });
export type CreateUserCommandDto = z.infer<typeof createUserCommandSchema>;
export type UpdateUserCommandDto = z.infer<typeof updateUserCommandSchema>;
