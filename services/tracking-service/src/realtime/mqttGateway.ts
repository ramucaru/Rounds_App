import mqtt from 'mqtt';
export interface GpsPoint { riderId: string; tripId?: string; latitude: number; longitude: number; heading?: number; speedMetersPerSecond?: number; capturedAt: string; }
export function connectMqttTrackingGateway(mqttUrl: string, onPoint: (point: GpsPoint) => Promise<void>) {
  const client = mqtt.connect(mqttUrl, { clientId: `tracking-service-${process.pid}`, clean: true, reconnectPeriod: 1_000 });
  client.on('connect', () => client.subscribe('roundz/riders/+/gps', { qos: 1 }));
  client.on('message', async (_topic, payload) => { await onPoint(JSON.parse(payload.toString()) as GpsPoint); });
  return client;
}
