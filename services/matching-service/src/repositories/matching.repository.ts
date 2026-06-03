import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateMatchingCommandDto } from '../dto/matching.dto.js';
export interface MatchingRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateMatchingCommandDto; }
export class MatchingRepository extends InMemoryRepository<MatchingRecord> { constructor() { super('matching'); } }
