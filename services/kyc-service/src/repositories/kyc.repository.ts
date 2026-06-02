import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateKycCommandDto } from '../dto/kyc.dto.js';
export interface KycRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateKycCommandDto; }
export class KycRepository extends InMemoryRepository<KycRecord> { constructor() { super('kyc'); } }
