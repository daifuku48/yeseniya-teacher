import { describe, expect, it } from 'vitest';
import { err, ok, type Result } from '@/shared';
import type { Lead } from '../domain/lead';
import type { LeadDeliveryError, LeadGateway } from './ports';
import { submitLead } from './submitLead';

const validInput = { name: 'Олена', phone: '0671234567', telegram: '@olena_tg', consent: true };

const createSpyGateway = (
  result: Result<void, LeadDeliveryError> = ok(undefined),
): LeadGateway & { readonly sent: Lead[] } => {
  const sent: Lead[] = [];
  return {
    sent,
    send: (lead) => {
      sent.push(lead);
      return Promise.resolve(result);
    },
  };
};

describe('submitLead', () => {
  it('sends a valid lead through the gateway', async () => {
    const gateway = createSpyGateway();

    const result = await submitLead(validInput, gateway);

    expect(result.ok).toBe(true);
    expect(gateway.sent).toEqual([validInput]);
  });

  it('does not call the gateway when validation fails', async () => {
    const gateway = createSpyGateway();

    const result = await submitLead({ ...validInput, phone: '' }, gateway);

    expect(result.ok).toBe(false);
    expect(gateway.sent).toEqual([]);
  });

  it('returns a delivery error when the gateway fails', async () => {
    const gateway = createSpyGateway(err({ kind: 'delivery' }));

    const result = await submitLead(validInput, gateway);

    expect(result).toEqual({ ok: false, error: { kind: 'delivery' } });
  });
});
