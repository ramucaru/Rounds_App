import { randomUUID } from 'node:crypto';
import { NotFoundError } from './errors.js';
export interface BaseEntity { id: string; createdAt: string; updatedAt: string; }
export class InMemoryRepository<T extends BaseEntity> {
  private readonly records = new Map<string, T>();
  constructor(private readonly entityName: string) {}
  async create(input: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T> {
    const now = new Date().toISOString();
    const entity = { ...input, id: randomUUID(), createdAt: now, updatedAt: now } as T;
    this.records.set(entity.id, entity);
    return entity;
  }
  async findById(id: string): Promise<T> { const entity = this.records.get(id); if (!entity) throw new NotFoundError(this.entityName, id); return entity; }
  async list(limit = 50): Promise<T[]> { return [...this.records.values()].slice(0, limit); }
  async update(id: string, patch: Partial<Omit<T, 'id' | 'createdAt'>>): Promise<T> {
    const existing = await this.findById(id);
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() } as T;
    this.records.set(id, updated);
    return updated;
  }
}
