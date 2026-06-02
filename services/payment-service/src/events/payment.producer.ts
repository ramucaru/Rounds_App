import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
import { PaymentRecord } from '../repositories/payment.repository.js';
const env = loadRuntimeEnv();
const bus = new KafkaEventBus('payment-service', env);
export async function publishPaymentEvent(type: string, record: PaymentRecord): Promise<void> {
  await bus.publish('roundz.payment.events', createEventEnvelope({ type, source: 'payment-service', traceId: record.id, payload: record }));
}
