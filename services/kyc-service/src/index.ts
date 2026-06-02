import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerKycRoutes } from './controllers/kyc.controller.js';
import { startKycConsumers } from './events/kyc.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'kyc-service', routePrefix: 'kyc', routes: registerKycRoutes });
await startKycConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
