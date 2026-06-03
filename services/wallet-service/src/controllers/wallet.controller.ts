import type { FastifyPluginAsync } from 'fastify';
import { createWalletCommandSchema, updateWalletCommandSchema } from '../dto/wallet.dto.js';
import { WalletDomainService } from '../services/wallet.service.js';
const domain = new WalletDomainService();
export const registerWalletRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Wallet Service',
    description: 'Wallet ledgers, balances, recharges and rider withdrawals',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createWalletCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateWalletCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
