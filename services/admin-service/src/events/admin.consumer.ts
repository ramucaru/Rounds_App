import type { FastifyBaseLogger } from 'fastify';
export async function startAdminConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'admin-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Admin Service.
}
