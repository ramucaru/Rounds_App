import { CreateMatchingCommandDto, UpdateMatchingCommandDto } from '../dto/matching.dto.js';
import { publishMatchingEvent } from '../events/matching.producer.js';
import { MatchingRecord, MatchingRepository } from '../repositories/matching.repository.js';
export class MatchingDomainService {
  private readonly repository = new MatchingRepository();
  async create(dto: CreateMatchingCommandDto): Promise<MatchingRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishMatchingEvent('matching.command.received', record);
    return record;
  }
  async findById(id: string): Promise<MatchingRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<MatchingRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateMatchingCommandDto): Promise<MatchingRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishMatchingEvent('matching.command.updated', record);
    return record;
  }
}
