import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateAuthCommandDto } from '../dto/auth.dto.js';
export interface AuthRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateAuthCommandDto; }
export class AuthRepository extends InMemoryRepository<AuthRecord> { constructor() { super('auth'); } }
