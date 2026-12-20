import { err, ok } from '@/shared';
import type { LeadGateway } from '../application/ports';
import { formatLeadMessage } from './formatLeadMessage';

const TELEGRAM_API_URL = 'https://api.telegram.org';
const DEFAULT_TIMEOUT_MS = 10_000;

export interface TelegramLeadGatewayOptions {
  readonly botToken: string;
  readonly chatId: string;
  readonly fetchFn?: typeof fetch;
  readonly timeoutMs?: number;
}

/**
 * Отправляет заявку прямо в Telegram-бота, без своего бекенда.
 * Токен попадает в код страницы и виден любому посетителю — используйте отдельного бота для сайта.
 */
export const createTelegramLeadGateway = ({
  botToken,
  chatId,
  fetchFn = fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
}: TelegramLeadGatewayOptions): LeadGateway => {
  const endpoint = `${TELEGRAM_API_URL}/bot${botToken}/sendMessage`;

  return {
    send: async (lead) => {
      try {
        const response = await fetchFn(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: formatLeadMessage(lead) }),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (response.ok) return ok(undefined);
        return err({ kind: 'delivery', cause: new Error(`HTTP ${String(response.status)}`) });
      } catch (cause) {
        return err({ kind: 'delivery', cause });
      }
    },
  };
};
