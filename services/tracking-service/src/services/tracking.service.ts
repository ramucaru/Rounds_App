import { CreateTrackingCommandDto, UpdateTrackingCommandDto } from '../dto/tracking.dto.js';
import { publishTrackingEvent } from '../events/tracking.producer.js';
import { TrackingRecord, TrackingRepository } from '../repositories/tracking.repository.js';
export class TrackingDomainService {
  private readonly repository = new TrackingRepository();
  async create(dto: CreateTrackingCommandDto): Promise<TrackingRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishTrackingEvent('tracking.command.received', record);
    return record;
  }
  async findById(id: string): Promise<TrackingRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<TrackingRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateTrackingCommandDto): Promise<TrackingRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishTrackingEvent('tracking.command.updated', record);
    return record;
  }
}
