import { describe, expect, it } from 'vitest';
import { parseConfig } from './config';

describe('parseConfig', () => {
  it('reads the API url', () => {
    expect(parseConfig({ VITE_API_URL: 'https://api.example.com' }).apiUrl).toBe(
      'https://api.example.com',
    );
  });

  it('treats a missing or empty API url as not set', () => {
    expect(parseConfig({}).apiUrl).toBeUndefined();
    expect(parseConfig({ VITE_API_URL: '' }).apiUrl).toBeUndefined();
  });

  it('throws on an invalid API url', () => {
    expect(() => parseConfig({ VITE_API_URL: 'not a url' })).toThrow('Invalid environment');
  });

  it('reads the telegram bot settings', () => {
    const config = parseConfig({ VITE_TELEGRAM_BOT_TOKEN: 'TOKEN', VITE_TELEGRAM_CHAT_ID: '42' });

    expect(config.telegram).toEqual({ botToken: 'TOKEN', chatId: '42' });
  });

  it('treats empty telegram settings as not set', () => {
    const config = parseConfig({ VITE_TELEGRAM_BOT_TOKEN: '', VITE_TELEGRAM_CHAT_ID: '' });

    expect(config.telegram).toBeUndefined();
  });

  it('throws when only one telegram setting is given', () => {
    expect(() => parseConfig({ VITE_TELEGRAM_BOT_TOKEN: 'TOKEN' })).toThrow(
      'Set VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID together',
    );
  });
});
