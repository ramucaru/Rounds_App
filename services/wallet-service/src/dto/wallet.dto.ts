import { z } from 'zod';
export const createWalletCommandSchema = z.object({
  aggregateId: z.string().min(1).optional(),
  actorId: z.string().min(1).optional(),
  vehicleType: z.enum(['AUTO', 'TWO_WHEELER', 'TRUCK']).optional(),
  locale: z.string().default('en-IN'),
  idempotencyKey: z.string().min(8).optional(),
  payload: z.record(z.string(), z.unknown()).default({})
});
export const updateWalletCommandSchema = createWalletCommandSchema.partial().extend({ status: z.enum(['received', 'validated', 'processing', 'completed', 'failed']).optional() });
export type CreateWalletCommandDto = z.infer<typeof createWalletCommandSchema>;
export type UpdateWalletCommandDto = z.infer<typeof updateWalletCommandSchema>;
