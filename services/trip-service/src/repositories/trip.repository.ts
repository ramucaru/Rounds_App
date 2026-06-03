import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateTripCommandDto } from '../dto/trip.dto.js';
export interface TripRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateTripCommandDto; }
export class TripRepository extends InMemoryRepository<TripRecord> { constructor() { super('trip'); } }
