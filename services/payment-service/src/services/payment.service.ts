import { CreatePaymentCommandDto, UpdatePaymentCommandDto } from '../dto/payment.dto.js';
import { publishPaymentEvent } from '../events/payment.producer.js';
import { PaymentRecord, PaymentRepository } from '../repositories/payment.repository.js';
export class PaymentDomainService {
  private readonly repository = new PaymentRepository();
  async create(dto: CreatePaymentCommandDto): Promise<PaymentRecord> {
    const record = await this.repository.create({ status: 'received', payload: dto });
    await publishPaymentEvent('payment.command.received', record);
    return record;
  }
  async findById(id: string): Promise<PaymentRecord> { return this.repository.findById(id); }
  async list(limit?: number): Promise<PaymentRecord[]> { return this.repository.list(limit); }
  async update(id: string, dto: UpdatePaymentCommandDto): Promise<PaymentRecord> {
    const existing = await this.repository.findById(id);
    const record = await this.repository.update(id, { status: dto.status, payload: { ...existing.payload, ...dto } });
    await publishPaymentEvent('payment.command.updated', record);
    return record;
  }
}
