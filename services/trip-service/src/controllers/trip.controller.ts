import type { FastifyPluginAsync } from 'fastify';
import { createTripCommandSchema, updateTripCommandSchema } from '../dto/trip.dto.js';
import { TripDomainService } from '../services/trip.service.js';
const domain = new TripDomainService();
export const registerTripRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Trip Service',
    description: 'Trip lifecycle, fare estimates, OTP trip verification and history',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createTripCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateTripCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
