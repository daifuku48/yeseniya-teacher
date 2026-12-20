import { err, ok } from '@/shared';
import type { LeadGateway } from '../application/ports';
import type { Lead } from '../domain/lead';

const LEADS_PATH = '/api/leads';
const DEFAULT_TIMEOUT_MS = 10_000;

export interface HttpLeadGatewayOptions {
  /** Базовый URL бекенда, например `https://api.example.com`. */
  readonly apiUrl: string;
  readonly fetchFn?: typeof fetch;
  readonly timeoutMs?: number;
}

/** Тело запроса — контракт с бекендом (`POST /api/leads` в yesya-project-backend). */
const toRequestBody = (lead: Lead): string =>
  JSON.stringify({
    name: lead.name,
    phone: lead.phone,
    telegram: lead.telegram,
    course: lead.course ?? '',
    comment: lead.comment ?? '',
    consent: lead.consent,
  });

/** Отправляет заявку в CRM-бекенд. Любой неуспех (сеть, таймаут, не-2xx) — ошибка доставки. */
export const createHttpLeadGateway = ({
  apiUrl,
  fetchFn = fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
}: HttpLeadGatewayOptions): LeadGateway => {
  const endpoint = new URL(LEADS_PATH, apiUrl).toString();

  return {
    send: async (lead) => {
      try {
        const response = await fetchFn(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: toRequestBody(lead),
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
