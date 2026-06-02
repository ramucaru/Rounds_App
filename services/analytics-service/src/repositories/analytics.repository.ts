import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateAnalyticsCommandDto } from '../dto/analytics.dto.js';
export interface AnalyticsRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateAnalyticsCommandDto; }
export class AnalyticsRepository extends InMemoryRepository<AnalyticsRecord> { constructor() { super('analytics'); } }
