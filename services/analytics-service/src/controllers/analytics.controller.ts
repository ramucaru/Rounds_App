import type { FastifyPluginAsync } from 'fastify';
import { createAnalyticsCommandSchema, updateAnalyticsCommandSchema } from '../dto/analytics.dto.js';
import { AnalyticsDomainService } from '../services/analytics.service.js';
const domain = new AnalyticsDomainService();
export const registerAnalyticsRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Analytics Service',
    description: 'Operational event aggregation, dashboards and metrics exports',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createAnalyticsCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateAnalyticsCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
