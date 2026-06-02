import type { FastifyPluginAsync } from 'fastify';
import { createUserCommandSchema, updateUserCommandSchema } from '../dto/user.dto.js';
import { UserDomainService } from '../services/user.service.js';
const domain = new UserDomainService();
export const registerUserRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'User Service',
    description: 'Customer profile, address book and contact management',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createUserCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateUserCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
