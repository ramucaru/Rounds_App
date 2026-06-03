import { z } from 'zod';

export const runtimeEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  AWS_REGION: z.string().default('ap-south-1'),
  KAFKA_BROKERS: z.string().default('localhost:9092'),
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  MQTT_URL: z.string().default('mqtt://localhost:1883'),
  POSTGRES_URL: z.string().optional(),
  MONGO_URL: z.string().optional(),
  JWT_ISSUER: z.string().optional(),
  JWT_AUDIENCE: z.string().optional(),
  JWT_PUBLIC_KEY: z.string().optional(),
  JWT_PRIVATE_KEY: z.string().optional()
});
export type RuntimeEnv = z.infer<typeof runtimeEnvSchema>;
export function loadRuntimeEnv(overrides: NodeJS.ProcessEnv = process.env): RuntimeEnv { return runtimeEnvSchema.parse(overrides); }
export function kafkaBrokers(env: Pick<RuntimeEnv, 'KAFKA_BROKERS'>): string[] { return env.KAFKA_BROKERS.split(',').map((broker) => broker.trim()).filter(Boolean); }
