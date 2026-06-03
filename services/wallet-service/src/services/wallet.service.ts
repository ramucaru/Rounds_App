import { CreateWalletCommandDto, UpdateWalletCommandDto } from '../dto/wallet.dto.js';
import { publishWalletEvent } from '../events/wallet.producer.js';
import { WalletRecord, WalletRepository } from '../repositories/wallet.repository.js';
export class WalletDomainService {
  private readonly repository = new WalletRepository();
  async create(dto: CreateWalletCommandDto): Promise<WalletRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishWalletEvent('wallet.command.received', record);
    return record;
  }
  async findById(id: string): Promise<WalletRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<WalletRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateWalletCommandDto): Promise<WalletRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishWalletEvent('wallet.command.updated', record);
    return record;
  }
}
