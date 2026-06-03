import type { FastifyBaseLogger } from 'fastify';
export async function startAnalyticsConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'analytics-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Analytics Service.
}
