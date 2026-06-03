import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import websocket from '@fastify/websocket';
import Fastify, { FastifyPluginAsync } from 'fastify';
import { collectDefaultMetrics, Registry } from 'prom-client';
import { DomainError } from './errors.js';
import { loadRuntimeEnv } from './env.js';
export interface ServiceAppOptions { serviceName: string; routePrefix: string; routes: FastifyPluginAsync; }
export async function buildServiceApp(options: ServiceAppOptions) {
  const env = loadRuntimeEnv();
  const registry = new Registry();
  collectDefaultMetrics({ register: registry, prefix: 'roundz_' });
  const app = Fastify({ logger: { level: env.LOG_LEVEL, redact: ['req.headers.authorization', 'req.body.otp', 'req.body.password'] }, requestIdHeader: 'x-correlation-id', disableRequestLogging: env.NODE_ENV === 'test' });
  await app.register(cors, { origin: true, credentials: true });
  await app.register(helmet);
  await app.register(rateLimit, { max: 1000, timeWindow: '1 minute' });
  await app.register(websocket);
  app.get('/health/live', async () => ({ status: 'ok', service: options.serviceName }));
  app.get('/health/ready', async () => ({ status: 'ready', service: options.serviceName }));
  app.get('/metrics', async (_request, reply) => { reply.header('Content-Type', registry.contentType); return registry.metrics(); });
  app.setErrorHandler((error, request, reply) => {
    const appError = error as Error & { validation?: unknown; statusCode?: number };
    request.log.error({ error: appError }, 'request failed');
    if (appError instanceof DomainError) {
      reply.status(appError.statusCode).send({ code: appError.code, message: appError.message, details: appError.details });
      return;
    }
    if (appError.validation) {
      reply.status(400).send({ code: 'VALIDATION_FAILED', message: appError.message });
      return;
    }
    reply.status(appError.statusCode ?? 500).send({ code: 'INTERNAL_SERVER_ERROR', message: 'Unexpected service failure' });
  });
  await app.register(options.routes, { prefix: `/v1/${options.routePrefix}` });
  return app;
}
