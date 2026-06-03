import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { TripRecord } from '../repositories/trip.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('trip-service', env);
export async function publishTripEvent(type: string, record: TripRecord): Promise<void> {
  await bus.publish('roundz.trip.events', createEventEnvelope({ type, source: 'trip-service', traceId: record.id, payload: record }));
}
