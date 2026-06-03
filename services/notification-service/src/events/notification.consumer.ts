import type { FastifyBaseLogger } from 'fastify';
export async function startNotificationConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'notification-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Notification Service.
}
