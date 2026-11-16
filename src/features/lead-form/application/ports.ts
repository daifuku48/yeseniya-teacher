import type { Result } from '@/shared';
import type { Lead } from '../domain/lead';

export interface LeadDeliveryError {
  readonly kind: 'delivery';
  readonly cause?: unknown;
}

/** Порт отправки заявки. Реализации — в infrastructure (API, Telegram, CRM, фейк для разработки). */
export interface LeadGateway {
  send(lead: Lead): Promise<Result<void, LeadDeliveryError>>;
}
