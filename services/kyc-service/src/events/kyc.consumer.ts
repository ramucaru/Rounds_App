import type { FastifyBaseLogger } from 'fastify';
export async function startKycConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'kyc-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by KYC Service.
}
