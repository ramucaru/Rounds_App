import type { FastifyPluginAsync } from 'fastify';
import { createNotificationCommandSchema, updateNotificationCommandSchema } from '../dto/notification.dto.js';
import { NotificationDomainService } from '../services/notification.service.js';
const domain = new NotificationDomainService();
export const registerNotificationRoutes: FastifyPluginAsync = async (app) => {
  app.get('/capabilities', async () => ({
    service: 'Notification Service',
    description: 'FCM delivery, SNS fallback, retries, dead letters and analytics',
    supportedVehicles: ['AUTO', 'TWO_WHEELER', 'TRUCK'],
    architecture: ['controller', 'service', 'repository', 'dto-validation', 'event-producer', 'event-consumer']
  }));
  app.post('/commands', async (request, reply) => { const dto = createNotificationCommandSchema.parse(request.body ?? {}); const result = await domain.create(dto); reply.code(201); return result; });
  app.get('/commands', async (request) => { const query = request.query as { limit?: string }; return domain.list(query.limit ? Number(query.limit) : undefined); });
  app.get('/commands/:id', async (request) => { const params = request.params as { id: string }; return domain.findById(params.id); });
  app.patch('/commands/:id', async (request) => { const params = request.params as { id: string }; const dto = updateNotificationCommandSchema.parse(request.body ?? {}); return domain.update(params.id, dto); });
};
