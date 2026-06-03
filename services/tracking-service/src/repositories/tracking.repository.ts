import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateTrackingCommandDto } from '../dto/tracking.dto.js';
export interface TrackingRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateTrackingCommandDto; }
export class TrackingRepository extends InMemoryRepository<TrackingRecord> { constructor() { super('tracking'); } }
