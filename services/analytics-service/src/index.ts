import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerAnalyticsRoutes } from './controllers/analytics.controller.js';
import { startAnalyticsConsumers } from './events/analytics.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'analytics-service', routePrefix: 'analytics', routes: registerAnalyticsRoutes });
await startAnalyticsConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
