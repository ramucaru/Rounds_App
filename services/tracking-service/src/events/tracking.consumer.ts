import type { FastifyBaseLogger } from 'fastify';
export async function startTrackingConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'tracking-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Tracking Service.
}
