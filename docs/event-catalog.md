# Kafka Event Catalog

| Topic | Producer | Consumers | Purpose |
| --- | --- | --- | --- |
| `roundz.auth.events` | Auth Service | Notification, Analytics | OTP, login and token lifecycle events |
| `roundz.trip.events` | Trip Service | Matching, Tracking, Wallet, Notification, Analytics | Trip requested, assigned, started, completed, cancelled |
| `roundz.matching.events` | Matching Service | Trip, Notification, Analytics | Rider candidates and dispatch results |
| `roundz.tracking.events` | Tracking Service | Trip, Analytics, Admin | GPS snapshots, ETA changes, geofence transitions |
| `roundz.wallet.events` | Wallet Service | Payment, Notification, Analytics | Ledger postings, balance updates, withdrawals |
| `roundz.payment.events` | Payment Service | Wallet, Notification, Analytics | Razorpay webhooks and payment status changes |
| `roundz.notification.delivery-events` | Notification Service | Analytics, Admin | FCM/SNS delivery status |
| `roundz.notification.dead-letter` | Notification Service | Support, Admin | Notification failures after retry exhaustion |
