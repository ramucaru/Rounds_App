import { CreateAnalyticsCommandDto, UpdateAnalyticsCommandDto } from '../dto/analytics.dto.js';
import { publishAnalyticsEvent } from '../events/analytics.producer.js';
import { AnalyticsRecord, AnalyticsRepository } from '../repositories/analytics.repository.js';
export class AnalyticsDomainService {
  private readonly repository = new AnalyticsRepository();
  async create(dto: CreateAnalyticsCommandDto): Promise<AnalyticsRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishAnalyticsEvent('analytics.command.received', record);
    return record;
  }
  async findById(id: string): Promise<AnalyticsRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<AnalyticsRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateAnalyticsCommandDto): Promise<AnalyticsRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishAnalyticsEvent('analytics.command.updated', record);
    return record;
  }
}
