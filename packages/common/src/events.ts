import { randomUUID } from 'node:crypto';
import { Consumer, EachMessagePayload, Kafka, Producer } from 'kafkajs';
import { kafkaBrokers, RuntimeEnv } from './env.js';
export interface EventEnvelope<TPayload = unknown> { id: string; type: string; source: string; timestamp: string; traceId?: string; payload: TPayload; }
export function createEventEnvelope<TPayload>(input: Omit<EventEnvelope<TPayload>, 'id' | 'timestamp'>): EventEnvelope<TPayload> { return { ...input, id: randomUUID(), timestamp: new Date().toISOString() }; }
export class KafkaEventBus {
  private producer?: Producer;
  private readonly kafka: Kafka;
  constructor(private readonly serviceName: string, env: Pick<RuntimeEnv, 'KAFKA_BROKERS'>) { this.kafka = new Kafka({ clientId: serviceName, brokers: kafkaBrokers(env) }); }
  async publish<TPayload>(topic: string, event: EventEnvelope<TPayload>): Promise<void> {
    if (!this.producer) { this.producer = this.kafka.producer({ allowAutoTopicCreation: false }); await this.producer.connect(); }
    await this.producer.send({ topic, messages: [{ key: event.traceId ?? event.id, value: JSON.stringify(event), headers: { eventType: event.type, eventSource: event.source } }] });
  }
  async subscribe<TPayload>(topic: string, groupId: string, handler: (event: EventEnvelope<TPayload>, raw: EachMessagePayload) => Promise<void>): Promise<Consumer> {
    const consumer = this.kafka.consumer({ groupId });
    await consumer.connect();
    await consumer.subscribe({ topic, fromBeginning: false });
    await consumer.run({ eachMessage: async (payload) => { if (!payload.message.value) return; await handler(JSON.parse(payload.message.value.toString()) as EventEnvelope<TPayload>, payload); } });
    return consumer;
  }
}
