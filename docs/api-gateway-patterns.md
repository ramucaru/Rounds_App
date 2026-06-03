# API Gateway Patterns

- CloudFront terminates global edge traffic and forwards only allowed paths to WAF-protected ALB/API Gateway origins.
- AWS API Gateway handles request validation, Cognito authorizers, throttling, usage plans and canary stage deployments.
- ALB Ingress routes service traffic inside EKS by path: `/v1/auth/*`, `/v1/trips/*`, `/v1/wallet/*`, `/socket.io/*`.
- External REST APIs remain synchronous and user-facing; cross-service work uses Kafka events.
- Every mutating command accepts an idempotency key and propagates `x-correlation-id`.
