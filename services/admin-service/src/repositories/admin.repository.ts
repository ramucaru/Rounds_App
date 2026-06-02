import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateAdminCommandDto } from '../dto/admin.dto.js';
export interface AdminRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateAdminCommandDto; }
export class AdminRepository extends InMemoryRepository<AdminRecord> { constructor() { super('admin'); } }
