import { CreateNotificationCommandDto, UpdateNotificationCommandDto } from '../dto/notification.dto.js';
import { publishNotificationEvent } from '../events/notification.producer.js';
import { NotificationRecord, NotificationRepository } from '../repositories/notification.repository.js';
export class NotificationDomainService {
  private readonly repository = new NotificationRepository();
  async create(dto: CreateNotificationCommandDto): Promise<NotificationRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishNotificationEvent('notification.command.received', record);
    return record;
  }
  async findById(id: string): Promise<NotificationRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<NotificationRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateNotificationCommandDto): Promise<NotificationRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishNotificationEvent('notification.command.updated', record);
    return record;
  }
}
