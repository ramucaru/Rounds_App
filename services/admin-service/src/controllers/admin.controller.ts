import type { FastifyPluginAsync } from 'fastify';
import { createAdminCommandSchema, updateAdminCommandSchema } from '../dto/admin.dto.js';
import { AdminDomainService } from '../services/admin.service.js';
const domain = new AdminDomainService();
export const registerAdminRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Admin Service',
    description: 'Admin APIs for support, moderation, monitoring and notification operations',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createAdminCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateAdminCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
