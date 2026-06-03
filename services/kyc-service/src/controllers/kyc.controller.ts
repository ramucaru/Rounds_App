import type { FastifyPluginAsync } from 'fastify';
import { createKycCommandSchema, updateKycCommandSchema } from '../dto/kyc.dto.js';
import { KycDomainService } from '../services/kyc.service.js';
const domain = new KycDomainService();
export const registerKycRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'KYC Service',
    description: 'Rider document workflow, S3 document metadata and approval state',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createKycCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateKycCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
