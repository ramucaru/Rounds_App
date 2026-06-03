import type { FastifyPluginAsync } from 'fastify';
import { createTrackingCommandSchema, updateTrackingCommandSchema } from '../dto/tracking.dto.js';
import { TrackingDomainService } from '../services/tracking.service.js';
const domain = new TrackingDomainService();
export const registerTrackingRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Tracking Service',
    description: 'Live GPS ingestion, ETA streams, WebSocket fanout and MQTT bridge',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createTrackingCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateTrackingCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
