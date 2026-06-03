import type { Server as HttpServer } from 'node:http';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { Server } from 'socket.io';
export async function attachSocketCluster(httpServer: HttpServer, redisUrl: string): Promise<Server> {
  const io = new Server(httpServer, { cors: { origin: true, credentials: true }, transports: ['websocket'], pingInterval: 20_000, pingTimeout: 10_000 });
  const publisher = createClient({ url: redisUrl });
  const subscriber = publisher.duplicate();
  await Promise.all([publisher.connect(), subscriber.connect()]);
  io.adapter(createAdapter(publisher, subscriber));
  io.on('connection', (socket) => {
    socket.on('trip:join', ({ tripId }: { tripId: string }) => socket.join(`trip:${tripId}`));
    socket.on('rider:join', ({ riderId }: { riderId: string }) => socket.join(`rider:${riderId}`));
  });
  return io;
}
