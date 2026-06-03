# Roundz Platform

Roundz is an enterprise-grade ride booking and delivery platform scaffold for auto, two-wheeler and truck workflows. The monorepo contains Flutter app shells, a React admin dashboard, Fastify TypeScript microservices, database schemas, Kubernetes/Helm deployment assets, Terraform AWS integration points and GitHub Actions CI/CD.

## Included

- 12 Fastify microservices: Auth, User, Rider, Trip, Matching, Tracking, Wallet, Payment, Notification, Analytics, Admin and KYC.
- Shared Node package for environment validation, logging, health checks, metrics, JWT helpers, Kafka, Redis and repository patterns.
- Flutter microfrontend shells for Customer and Rider apps.
- React/Vite admin dashboard shell.
- Socket.IO cluster and MQTT gateway setup in Tracking Service.
- Notification pipeline with FCM primary, SNS fallback, Kafka analytics and dead-letter flow.
- PostgreSQL schema and MongoDB collection/index guidance.
- Helm chart, per-service Kubernetes manifests, Dockerfiles, Terraform AWS resources and GitHub Actions workflow.

## Structure

```text
apps/                       Flutter mobile shells and React admin dashboard
database/                   PostgreSQL schema and MongoDB collection design
docs/                       Architecture, API gateway and Kafka event catalog
infra/                      Docker Compose, Kubernetes, Helm and Terraform
packages/common/            Shared Fastify platform library
services/*-service/         Controller/service/repository/DTO/events/Docker/K8s service packages
```

## Local workflow

```bash
npm install
npm run build
npm run typecheck
docker compose -f infra/docker-compose.local.yml up -d
PORT=3001 npm start -w @roundz/auth-service
```

See `docs/architecture.md` for the full scalable architecture and deployment strategy.
