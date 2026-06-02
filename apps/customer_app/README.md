# Roundz Customer

Flutter microfrontend shell for Roundz Customer. Each business area is isolated behind a module boundary with its own routing, state providers, API clients, localization bundle and integration tests.

## Modules

- Auth
- Booking
- Tracking
- Wallet
- Notification
- Trip History
- Profile
- Support

## Runtime integrations

- AWS Cognito JWT authentication and phone OTP flows.
- Socket.IO channels for trip, wallet, ETA and online state updates.
- MQTT client for rider GPS streaming and tracking subscriptions.
- Firebase Cloud Messaging for push notifications with AWS SNS fallback handled server side.
- Razorpay wallet recharge and payment callback handoff.
