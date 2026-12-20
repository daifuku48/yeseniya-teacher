import { describe, expect, it } from 'vitest';
import type { Lead } from '../domain/lead';
import { formatLeadMessage } from './formatLeadMessage';
import { createTelegramLeadGateway } from './telegramLeadGateway';

const lead: Lead = { name: 'Олена', phone: '0671234567', telegram: '@olena_tg', consent: true };
const options = { botToken: 'TOKEN', chatId: '42' };

interface RecordedRequest {
  readonly url: string;
  readonly init: RequestInit | undefined;
}

const createFakeFetch = (respond: () => Promise<Response>) => {
  const requests: RecordedRequest[] = [];
  const fetchFn: typeof fetch = (input, init) => {
    requests.push({ url: input instanceof Request ? input.url : input.toString(), init });
    return respond();
  };
  return { fetchFn, requests };
};

describe('createTelegramLeadGateway', () => {
  it('posts the formatted lead to the configured chat', async () => {
    const { fetchFn, requests } = createFakeFetch(() => Promise.resolve(new Response('{}')));
    const gateway = createTelegramLeadGateway({ ...options, fetchFn });

    const result = await gateway.send(lead);

    expect(result.ok).toBe(true);
    expect(requests[0]?.url).toBe('https://api.telegram.org/botTOKEN/sendMessage');
    expect(requests[0]?.init?.body).toBe(
      JSON.stringify({ chat_id: '42', text: formatLeadMessage(lead) }),
    );
  });

  it('returns a delivery error when Telegram rejects the request', async () => {
    const { fetchFn } = createFakeFetch(() => Promise.resolve(new Response('', { status: 401 })));
    const gateway = createTelegramLeadGateway({ ...options, fetchFn });

    const result = await gateway.send(lead);

    expect(result).toMatchObject({ ok: false, error: { kind: 'delivery' } });
  });

  it('returns a delivery error when the network fails', async () => {
    const { fetchFn } = createFakeFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const gateway = createTelegramLeadGateway({ ...options, fetchFn });

    const result = await gateway.send(lead);

    expect(result).toMatchObject({ ok: false, error: { kind: 'delivery' } });
  });
});
