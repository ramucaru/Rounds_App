import type { FastifyBaseLogger } from 'fastify';
export async function startMatchingConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'matching-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Matching Service.
}
