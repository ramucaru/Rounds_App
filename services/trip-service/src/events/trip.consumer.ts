import type { FastifyBaseLogger } from 'fastify';
export async function startTripConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'trip-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Trip Service.
}
