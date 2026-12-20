import { describe, expect, it } from 'vitest';
import type { Lead } from '../domain/lead';
import { formatLeadMessage } from './formatLeadMessage';

const lead: Lead = { name: 'Олена', phone: '0671234567', telegram: '@olena_tg', consent: true };

describe('formatLeadMessage', () => {
  it('lists name, phone and telegram nick', () => {
    const message = formatLeadMessage(lead);

    expect(message).toContain('Ім’я: Олена');
    expect(message).toContain('Телефон: 0671234567');
    expect(message).toContain('Telegram: @olena_tg');
  });

  it('omits course and comment when they are empty', () => {
    const message = formatLeadMessage({ ...lead, course: '', comment: '' });

    expect(message).not.toContain('Курс');
    expect(message).not.toContain('Коментар');
  });

  it('includes course and comment when present', () => {
    const message = formatLeadMessage({ ...lead, course: 'A2', comment: 'Вечірні групи' });

    expect(message).toContain('Курс: A2');
    expect(message).toContain('Коментар: Вечірні групи');
  });
});
