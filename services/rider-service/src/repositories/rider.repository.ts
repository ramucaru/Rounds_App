import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateRiderCommandDto } from '../dto/rider.dto.js';
export interface RiderRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateRiderCommandDto; }
export class RiderRepository extends InMemoryRepository<RiderRecord> { constructor() { super('rider'); } }
