import { Redis } from 'ioredis';
import { RuntimeEnv } from './env.js';
export function createRedisClient(serviceName: string, env: Pick<RuntimeEnv, 'REDIS_URL'>): Redis {
  return new Redis(env.REDIS_URL, { connectionName: serviceName, lazyConnect: true, maxRetriesPerRequest: 2, enableReadyCheck: true });
}
