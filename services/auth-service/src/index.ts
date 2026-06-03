import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerAuthRoutes } from './controllers/auth.controller.js';
import { startAuthConsumers } from './events/auth.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'auth-service', routePrefix: 'auth', routes: registerAuthRoutes });
await startAuthConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
