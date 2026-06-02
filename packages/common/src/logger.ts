import pino from 'pino';
import { loadRuntimeEnv } from './env.js';
export function createLogger(serviceName: string) {
  const env = loadRuntimeEnv();
  return pino({ level: env.LOG_LEVEL, base: { service: serviceName, environment: env.NODE_ENV }, redact: ['req.headers.authorization', 'password', 'otp', 'token', '*.secret'] });
}
