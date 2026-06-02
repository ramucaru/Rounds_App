import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerUserRoutes } from './controllers/user.controller.js';
import { startUserConsumers } from './events/user.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'user-service', routePrefix: 'user', routes: registerUserRoutes });
await startUserConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
