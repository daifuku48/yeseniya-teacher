import { describe, expect, it } from 'vitest';
import { parseConfig } from './config';

describe('parseConfig', () => {
  it('reads the API url', () => {
    expect(parseConfig({ VITE_API_URL: 'https://api.example.com' })).toEqual({
      apiUrl: 'https://api.example.com',
    });
  });

  it('treats a missing or empty API url as not set', () => {
    expect(parseConfig({}).apiUrl).toBeUndefined();
    expect(parseConfig({ VITE_API_URL: '' }).apiUrl).toBeUndefined();
  });

  it('throws on an invalid API url', () => {
    expect(() => parseConfig({ VITE_API_URL: 'not a url' })).toThrow('Invalid environment');
  });
});
