# Roundz Enterprise Architecture

## System flow

```mermaid
flowchart TD
  A[Flutter Customer/Rider Apps + React Admin] --> CF[AWS CloudFront]
  CF --> WAF[AWS WAF]
  WAF --> ALB[AWS ALB]
  ALB --> APIGW[AWS API Gateway]
  APIGW --> EKS[AWS EKS]
  EKS --> SVC[Fastify TypeScript Microservices]
  SVC --> MSK[AWS MSK Kafka]
  SVC --> REDIS[AWS ElastiCache Redis]
  SVC --> MQTT[MQTT Broker]
  SVC --> RDS[AWS RDS PostgreSQL]
  SVC --> MONGO[MongoDB Atlas]
  SVC --> S3[AWS S3]
  SVC --> FCM[Firebase FCM]
  SVC --> SNS[AWS SNS Fallback]
```

## Backend architecture

Every service contains a controller layer, service layer, repository layer, DTO validation, Kafka producer/consumer hooks, logging, health checks, Docker support and Kubernetes manifests. The scaffold uses Fastify and TypeScript only; Express is intentionally absent.

## Frontend architecture

- Customer Flutter microfrontend shell: Auth, Booking, Tracking, Wallet, Notification, Trip History, Profile and Support.
- Rider Flutter microfrontend shell: Rider Auth, KYC, Trip Request, Navigation, Earnings, Wallet, Notification, Tracking and Online Status.
- React admin dashboard shell: User Management, Rider Management, Trip Monitoring, Wallet Management, Analytics Dashboard, Notification Center and Support System.

## Microservice communication

Synchronous APIs are user-facing and routed by AWS API Gateway/ALB. Cross-service workflows publish Kafka events with aggregate IDs as partition keys. Redis stores sessions, OTPs, rate limits, availability and realtime state. MQTT ingests high-frequency GPS and Socket.IO distributes trip, wallet, ETA and online state updates.

## AWS infrastructure

Use Route53, CloudFront, WAF, ALB, API Gateway, EKS, EC2/ECR, MSK Kafka, ElastiCache Redis, RDS PostgreSQL, MongoDB Atlas, S3, CloudWatch, SNS, SQS retry queues, Secrets Manager, Cognito and IAM roles for service accounts. All data paths require TLS and KMS-backed encryption at rest.

## Realtime and push notification architecture

Tracking Service includes Socket.IO Redis adapter setup and MQTT gateway setup. Notification Service consumes MSK events, renders locale-aware templates, sends FCM pushes, falls back to SNS, emits delivery analytics and writes failures to retry/dead-letter topics or SQS queues.

## Scalability and multi-region

Mumbai (`ap-south-1`) is primary and Singapore (`ap-southeast-1`) is secondary. Use stateless Fastify pods, HPA, cluster autoscaling, Kafka partitioning, Redis clustering, read replicas, table partitioning/sharding, Socket.IO distributed adapters, MQTT broker clustering, Route53 health checks, S3 CRR, RDS replica promotion and MongoDB Atlas global clusters.

## Observability

Emit structured logs to CloudWatch/ELK, metrics to Prometheus/Grafana and traces to Jaeger. Health endpoints and SLO dashboards should be wired into alerting for API latency, Kafka lag, notification failures, GPS ingestion lag, payment webhook errors and trip matching SLA.
