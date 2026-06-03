import type { FastifyBaseLogger } from 'fastify';
export async function startWalletConsumers(logger: FastifyBaseLogger): Promise<void> {
  logger.info({ consumer: 'wallet-service', status: 'registered' }, 'Kafka consumers registered');
  // Register Kafka subscriptions here for commands owned by Wallet Service.
}
