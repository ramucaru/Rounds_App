import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerAdminRoutes } from './controllers/admin.controller.js';
import { startAdminConsumers } from './events/admin.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'admin-service', routePrefix: 'admin', routes: registerAdminRoutes });
await startAdminConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
