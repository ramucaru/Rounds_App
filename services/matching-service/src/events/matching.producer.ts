import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { MatchingRecord } from '../repositories/matching.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('matching-service', env);
export async function publishMatchingEvent(type: string, record: MatchingRecord): Promise<void> {
  await bus.publish('roundz.matching.events', createEventEnvelope({ type, source: 'matching-service', traceId: record.id, payload: record }));
}
