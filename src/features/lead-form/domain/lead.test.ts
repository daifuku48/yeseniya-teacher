import { describe, expect, it } from 'vitest';
import { LEAD_ERRORS, validateLead } from './lead';

const validInput = {
  name: 'Олена',
  phone: '+380 67 123 45 67',
  telegram: '@olena_tg',
  course: 'A2',
  comment: '',
  consent: true,
};

describe('validateLead', () => {
  it('accepts a valid lead and trims text fields', () => {
    const result = validateLead({ ...validInput, name: '  Олена  ' });

    expect(result).toEqual({ ok: true, value: { ...validInput, name: 'Олена' } });
  });

  it('accepts a lead without optional fields', () => {
    const result = validateLead({
      name: 'Олена',
      phone: '0671234567',
      telegram: '@olena_tg',
      consent: true,
    });

    expect(result.ok).toBe(true);
  });

  it('returns an error for each invalid field', () => {
    const result = validateLead({ name: 'О', phone: '123', telegram: '', consent: false });

    expect(result).toEqual({
      ok: false,
      error: {
        name: LEAD_ERRORS.name,
        phone: LEAD_ERRORS.phone,
        telegram: LEAD_ERRORS.telegram,
        consent: LEAD_ERRORS.consent,
      },
    });
  });

  it('rejects a too long comment', () => {
    const result = validateLead({ ...validInput, comment: 'а'.repeat(1001) });

    expect(result).toEqual({ ok: false, error: { comment: LEAD_ERRORS.comment } });
  });

  it('rejects phone numbers with letters', () => {
    const result = validateLead({ ...validInput, phone: '+380 67 ABC 45 67' });

    expect(result).toEqual({ ok: false, error: { phone: LEAD_ERRORS.phone } });
  });

  it('requires the telegram nick', () => {
    const result = validateLead({ ...validInput, telegram: '  ' });

    expect(result).toEqual({ ok: false, error: { telegram: LEAD_ERRORS.telegram } });
  });
});
