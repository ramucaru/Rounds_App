import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreateUserCommandDto } from '../dto/user.dto.js';
export interface UserRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreateUserCommandDto; }
export class UserRepository extends InMemoryRepository<UserRecord> { constructor() { super('user'); } }
