import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerTripRoutes } from './controllers/trip.controller.js';
import { startTripConsumers } from './events/trip.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'trip-service', routePrefix: 'trip', routes: registerTripRoutes });
await startTripConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
