import { CreateAdminCommandDto, UpdateAdminCommandDto } from '../dto/admin.dto.js';
import { publishAdminEvent } from '../events/admin.producer.js';
import { AdminRecord, AdminRepository } from '../repositories/admin.repository.js';
export class AdminDomainService {
  private readonly repository = new AdminRepository();
  async create(dto: CreateAdminCommandDto): Promise<AdminRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishAdminEvent('admin.command.received', record);
    return record;
  }
  async findById(id: string): Promise<AdminRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<AdminRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateAdminCommandDto): Promise<AdminRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishAdminEvent('admin.command.updated', record);
    return record;
  }
}
