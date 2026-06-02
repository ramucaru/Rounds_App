import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateNotificationCommandDto } from '../dto/notification.dto.js';
export interface NotificationRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateNotificationCommandDto; }
export class NotificationRepository extends InMemoryRepository<NotificationRecord> { constructor() { super('notification'); } }
