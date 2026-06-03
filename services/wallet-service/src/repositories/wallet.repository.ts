import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateWalletCommandDto } from '../dto/wallet.dto.js';
export interface WalletRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateWalletCommandDto; }
export class WalletRepository extends InMemoryRepository<WalletRecord> { constructor() { super('wallet'); } }
