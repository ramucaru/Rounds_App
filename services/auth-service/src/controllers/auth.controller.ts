import type { FastifyPluginAsync } from 'fastify';
import { createAuthCommandSchema, updateAuthCommandSchema } from '../dto/auth.dto.js';
import { AuthDomainService } from '../services/auth.service.js';
const domain = new AuthDomainService();
export const registerAuthRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Auth Service',
    description: 'Authentication, Cognito federation, OTP issuance and JWT token lifecycle',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createAuthCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateAuthCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
