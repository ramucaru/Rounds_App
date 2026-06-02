import type { FastifyBaseLogger } from 'fastify';
export async function startAuthConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'auth-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Auth Service.
}
