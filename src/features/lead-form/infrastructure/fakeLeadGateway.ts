import { ok } from '@/shared';
import type { LeadGateway } from '../application/ports';

interface FakeLeadGatewayOptions {
  readonly delayMs?: number;
}

/**
 * Временная реализация для разработки: имитирует задержку сети и всегда успешна.
 * Заменить на реальный канал (API / Telegram-бот / CRM), когда он будет выбран.
 */
export const createFakeLeadGateway = ({
  delayMs = 700,
}: FakeLeadGatewayOptions = {}): LeadGateway => ({
  send: () =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(ok(undefined));
      }, delayMs);
    }),
});
