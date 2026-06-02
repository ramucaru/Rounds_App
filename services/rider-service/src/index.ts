import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerRiderRoutes } from './controllers/rider.controller.js';
import { startRiderConsumers } from './events/rider.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'rider-service', routePrefix: 'rider', routes: registerRiderRoutes });
await startRiderConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
