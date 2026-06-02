import { CreateRiderCommandDto, UpdateRiderCommandDto } from '../dto/rider.dto.js';
import { publishRiderEvent } from '../events/rider.producer.js';
import { RiderRecord, RiderRepository } from '../repositories/rider.repository.js';
export class RiderDomainService {
  private readonly repository = new RiderRepository();
  async create(dto: CreateRiderCommandDto): Promise<RiderRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishRiderEvent('rider.command.received', record);
    return record;
  }
  async findById(id: string): Promise<RiderRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<RiderRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateRiderCommandDto): Promise<RiderRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishRiderEvent('rider.command.updated', record);
    return record;
  }
}
