import { createEventEnvelope, KafkaEventBus, loadRuntimeEnv } from '@roundz/common';
export type NotificationChannel = 'FCM' | 'SNS';
export interface NotificationRequest { userId: string; locale: 'en-IN' | 'hi-IN' | 'ta-IN' | 'te-IN' | 'kn-IN'; type: 'TRIP_REQUEST' | 'RIDER_ASSIGNED' | 'OTP' | 'WALLET' | 'PROMOTION' | 'EMERGENCY'; title: string; body: string; data?: Record<string, string>; }
export interface NotificationProvider { readonly channel: NotificationChannel; send(request: NotificationRequest): Promise<{ providerMessageId: string }>; }
export class NotificationPipeline {
  private readonly env = loadRuntimeEnv();
  private readonly bus = new KafkaEventBus('notification-service', this.env);
  constructor(private readonly primary: NotificationProvider, private readonly fallback: NotificationProvider) {}
  async deliver(request: NotificationRequest): Promise<void> {
    try {
      const result = await this.primary.send(request);
      await this.publishDeliveryEvent('notification.delivered', request, result.providerMessageId, this.primary.channel);
    } catch (error) {
      try { const result = await this.fallback.send(request); await this.publishDeliveryEvent('notification.fallback_delivered', request, result.providerMessageId, this.fallback.channel); }
      catch (fallbackError) { await this.publishDeadLetter(request, fallbackError); throw fallbackError; }
    }
  }
  private async publishDeliveryEvent(type: string, request: NotificationRequest, providerMessageId: string, channel: NotificationChannel) {
    await this.bus.publish('roundz.notification.delivery-events', createEventEnvelope({ type, source: 'notification-service', traceId: providerMessageId, payload: { request, providerMessageId, channel } }));
  }
  private async publishDeadLetter(request: NotificationRequest, error: unknown) {
    await this.bus.publish('roundz.notification.dead-letter', createEventEnvelope({ type: 'notification.delivery_failed', source: 'notification-service', payload: { request, error: error instanceof Error ? error.message : String(error) } }));
  }
}
