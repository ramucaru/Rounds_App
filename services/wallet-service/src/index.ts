import { buildServiceApp, loadRuntimeEnv } from '@roundz/common';
import { registerWalletRoutes } from './controllers/wallet.controller.js';
import { startWalletConsumers } from './events/wallet.consumer.js';
const env = loadRuntimeEnv();
const app = await buildServiceApp({ serviceName: 'wallet-service', routePrefix: 'wallet', routes: registerWalletRoutes });
await startWalletConsumers(app.log);
await app.listen({ host: env.HOST, port: env.PORT });
