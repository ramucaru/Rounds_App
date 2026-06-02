import { CreateAuthCommandDto, UpdateAuthCommandDto } from '../dto/auth.dto.js';
import { publishAuthEvent } from '../events/auth.producer.js';
import { AuthRecord, AuthRepository } from '../repositories/auth.repository.js';
export class AuthDomainService {
  private readonly repository = new AuthRepository();
  async create(dto: CreateAuthCommandDto): Promise<AuthRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishAuthEvent('auth.command.received', record);
    return record;
  }
  async findById(id: string): Promise<AuthRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<AuthRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateAuthCommandDto): Promise<AuthRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishAuthEvent('auth.command.updated', record);
    return record;
  }
}
