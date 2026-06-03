import type { FastifyPluginAsync } from 'fastify';
import { createPaymentCommandSchema, updatePaymentCommandSchema } from '../dto/payment.dto.js';
import { PaymentDomainService } from '../services/payment.service.js';
const domain = new PaymentDomainService();
export const registerPaymentRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Payment Service',
    description: 'Razorpay payment orchestration, webhooks and settlement events',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createPaymentCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updatePaymentCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
