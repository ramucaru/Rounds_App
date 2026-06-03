import type { FastifyBaseLogger } from 'fastify';
export async function startUserConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'user-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by User Service.
}
