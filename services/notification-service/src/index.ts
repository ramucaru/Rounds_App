import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerNotificationRoutes } from './controllers/notification.controller.js';
import { startNotificationConsumers } from './events/notification.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'notification-service', routePrefix: 'notification', routes: registerNotificationRoutes });
await startNotificationConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
