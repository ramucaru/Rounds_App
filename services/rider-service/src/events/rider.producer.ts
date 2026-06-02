import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { RiderRecord } from '../repositories/rider.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('rider-service', env);
export async function publishRiderEvent(type: string, record: RiderRecord): Promise<void> {
  await bus.publish('roundz.rider.events', createEventEnvelope({ type, source: 'rider-service', traceId: record.id, payload: record }));
}
