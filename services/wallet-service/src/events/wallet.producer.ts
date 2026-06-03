import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { WalletRecord } from '../repositories/wallet.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('wallet-service', env);
export async function publishWalletEvent(type: string, record: WalletRecord): Promise<void> {
  await bus.publish('roundz.wallet.events', createEventEnvelope({ type, source: 'wallet-service', traceId: record.id, payload: record }));
}
