import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { AnalyticsRecord } from '../repositories/analytics.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('analytics-service', env);
export async function publishAnalyticsEvent(type: string, record: AnalyticsRecord): Promise<void> {
  await bus.publish('roundz.analytics.events', createEventEnvelope({ type, source: 'analytics-service', traceId: record.id, payload: record }));
}
