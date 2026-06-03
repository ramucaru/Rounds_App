import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { KycRecord } from '../repositories/kyc.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('kyc-service', env);
export async function publishKycEvent(type: string, record: KycRecord): Promise<void> {
  await bus.publish('roundz.kyc.events', createEventEnvelope({ type, source: 'kyc-service', traceId: record.id, payload: record }));
}
