import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { AuthRecord } from '../repositories/auth.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('auth-service', env);
export async function publishAuthEvent(type: string, record: AuthRecord): Promise<void> {
  await bus.publish('roundz.auth.events', createEventEnvelope({ type, source: 'auth-service', traceId: record.id, payload: record }));
}
