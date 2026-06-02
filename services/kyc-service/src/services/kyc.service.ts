import { CreateKycCommandDto, UpdateKycCommandDto } from '../dto/kyc.dto.js';
import { publishKycEvent } from '../events/kyc.producer.js';
import { KycRecord, KycRepository } from '../repositories/kyc.repository.js';
export class KycDomainService {
  private readonly repository = new KycRepository();
  async create(dto: CreateKycCommandDto): Promise<KycRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishKycEvent('kyc.command.received', record);
    return record;
  }
  async findById(id: string): Promise<KycRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<KycRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateKycCommandDto): Promise<KycRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishKycEvent('kyc.command.updated', record);
    return record;
  }
}
