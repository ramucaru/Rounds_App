import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { UserRecord } from '../repositories/user.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('user-service', env);
export async function publishUserEvent(type: string, record: UserRecord): Promise<void> {
  await bus.publish('roundz.user.events', createEventEnvelope({ type, source: 'user-service', traceId: record.id, payload: record }));
}
