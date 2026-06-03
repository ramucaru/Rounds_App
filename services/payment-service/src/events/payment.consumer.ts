import type { FastifyBaseLogger } from 'fastify';
export async function startPaymentConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'payment-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Payment Service.
}
