# MongoDB Atlas Collections

- `gps_history`: sharded by `riderId` and time-bucketed for high-volume GPS writes.
- `event_logs`: append-only Kafka event archive for replay and audit.
- `notification_logs`: FCM/SNS delivery attempts, device tokens, locale and status.
- `analytics_rollups`: pre-aggregated operational metrics for admin dashboards.

Recommended indexes:

```javascript
db.gps_history.createIndex({ riderId: 1, capturedAt: -1 });
db.gps_history.createIndex({ tripId: 1, capturedAt: -1 });
db.event_logs.createIndex({ type: 1, timestamp: -1 });
db.notification_logs.createIndex({ userId: 1, createdAt: -1 });
```
