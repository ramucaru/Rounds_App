import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerPaymentRoutes } from './controllers/payment.controller.js';
import { startPaymentConsumers } from './events/payment.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'payment-service', routePrefix: 'payment', routes: registerPaymentRoutes });
await startPaymentConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
