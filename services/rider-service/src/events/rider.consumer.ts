import type { FastifyBaseLogger } from 'fastify';
export async function startRiderConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'rider-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Rider Service.
}
