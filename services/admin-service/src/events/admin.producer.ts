import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { AdminRecord } from '../repositories/admin.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('admin-service', env);
export async function publishAdminEvent(type: string, record: AdminRecord): Promise<void> {
  await bus.publish('roundz.admin.events', createEventEnvelope({ type, source: 'admin-service', traceId: record.id, payload: record }));
}
