import type { FastifyPluginAsync } from 'fastify';
import { createMatchingCommandSchema, updateMatchingCommandSchema } from '../dto/matching.dto.js';
import { MatchingDomainService } from '../services/matching.service.js';
const domain = new MatchingDomainService();
export const registerMatchingRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Matching Service',
    description: 'Nearby rider discovery, dispatch ranking and trip request fanout',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createMatchingCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateMatchingCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
