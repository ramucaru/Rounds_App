import { CreateUserCommandDto, UpdateUserCommandDto } from '../dto/user.dto.js';
import { publishUserEvent } from '../events/user.producer.js';
import { UserRecord, UserRepository } from '../repositories/user.repository.js';
export class UserDomainService {
  private readonly repository = new UserRepository();
  async create(dto: CreateUserCommandDto): Promise<UserRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishUserEvent('user.command.received', record);
    return record;
  }
  async findById(id: string): Promise<UserRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<UserRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateUserCommandDto): Promise<UserRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishUserEvent('user.command.updated', record);
    return record;
  }
}
