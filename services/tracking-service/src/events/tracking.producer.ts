import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { TrackingRecord } from '../repositories/tracking.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('tracking-service', env);
export async function publishTrackingEvent(type: string, record: TrackingRecord): Promise<void> {
  await bus.publish('roundz.tracking.events', createEventEnvelope({ type, source: 'tracking-service', traceId: record.id, payload: record }));
}
