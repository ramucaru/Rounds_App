import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerTrackingRoutes } from './controllers/tracking.controller.js';
import { startTrackingConsumers } from './events/tracking.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'tracking-service', routePrefix: 'tracking', routes: registerTrackingRoutes });
await startTrackingConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
