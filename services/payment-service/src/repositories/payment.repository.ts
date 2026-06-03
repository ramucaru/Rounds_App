import { BaseEntity, InMemoryRepository } from '@roundz/common';
import { CreatePaymentCommandDto } from '../dto/payment.dto.js';
export interface PaymentRecord extends BaseEntity { status: 'received' | 'validated' | 'processing' | 'completed' | 'failed'; payload: CreatePaymentCommandDto; }
export class PaymentRepository extends InMemoryRepository<PaymentRecord> { constructor() { super('payment'); } }
