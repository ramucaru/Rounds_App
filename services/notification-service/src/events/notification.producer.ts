import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { NotificationRecord } from '../repositories/notification.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('notification-service', env);
export async function publishNotificationEvent(type: string, record: NotificationRecord): Promise<void> {
  await bus.publish('roundz.notification.events', createEventEnvelope({ type, source: 'notification-service', traceId: record.id, payload: record }));
}
