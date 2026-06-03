import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerMatchingRoutes } from './controllers/matching.controller.js';
import { startMatchingConsumers } from './events/matching.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'matching-service', routePrefix: 'matching', routes: registerMatchingRoutes });
await startMatchingConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
