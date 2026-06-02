import { CreateTripCommandDto, UpdateTripCommandDto } from '../dto/trip.dto.js';
import { publishTripEvent } from '../events/trip.producer.js';
import { TripRecord, TripRepository } from '../repositories/trip.repository.js';
export class TripDomainService {
  private readonly repository = new TripRepository();
  async create(dto: CreateTripCommandDto): Promise<TripRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishTripEvent('trip.command.received', record);
    return record;
  }
  async findById(id: string): Promise<TripRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<TripRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdateTripCommandDto): Promise<TripRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishTripEvent('trip.command.updated', record);
    return record;
  }
}
