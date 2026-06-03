import type { FastifyPluginAsync } from 'fastify';
import { createRiderCommandSchema, updateRiderCommandSchema } from '../dto/rider.dto.js';
import { RiderDomainService } from '../services/rider.service.js';
const domain = new RiderDomainService();
export const registerRiderRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Rider Service',
    description: 'Rider profile, vehicle inventory, availability and onboarding state',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createRiderCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateRiderCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
