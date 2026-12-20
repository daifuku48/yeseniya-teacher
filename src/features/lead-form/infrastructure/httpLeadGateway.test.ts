import { describe, expect, it } from 'vitest';
import type { Lead } from '../domain/lead';
import { createHttpLeadGateway } from './httpLeadGateway';

const lead: Lead = {
  name: 'Олена',
  phone: '0671234567',
  telegram: '@olena_tg',
  course: 'A2',
  consent: true,
};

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

describe('createHttpLeadGateway', () => {
  it('posts the lead as JSON to the backend leads endpoint', async () => {
    const { fetchFn, requests } = createFakeFetch(() =>
      Promise.resolve(new Response(null, { status: 202 })),
    );
    const gateway = createHttpLeadGateway({ apiUrl: 'https://api.example.com', fetchFn });

    const result = await gateway.send(lead);

    expect(result.ok).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]?.url).toBe('https://api.example.com/api/leads');
    expect(requests[0]?.init?.method).toBe('POST');
    expect(requests[0]?.init?.body).toBe(
      JSON.stringify({
        name: 'Олена',
        phone: '0671234567',
        telegram: '@olena_tg',
        course: 'A2',
        comment: '',
        consent: true,
      }),
    );
  });

  it('returns a delivery error when the backend rejects the lead', async () => {
    const { fetchFn } = createFakeFetch(() => Promise.resolve(new Response(null, { status: 429 })));
    const gateway = createHttpLeadGateway({ apiUrl: 'https://api.example.com', fetchFn });

    const result = await gateway.send(lead);

    expect(result).toMatchObject({ ok: false, error: { kind: 'delivery' } });
  });

  it('returns a delivery error when the network fails', async () => {
    const { fetchFn } = createFakeFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const gateway = createHttpLeadGateway({ apiUrl: 'https://api.example.com', fetchFn });

    const result = await gateway.send(lead);

    expect(result).toMatchObject({ ok: false, error: { kind: 'delivery' } });
  });
});
