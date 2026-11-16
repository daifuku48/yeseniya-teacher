import { describe, expect, it } from 'vitest';
import { err, ok } from './result';

describe('Result', () => {
  it('ok wraps a successful value', () => {
    const result = ok(42);

    expect(result).toEqual({ ok: true, value: 42 });
  });

  it('err wraps an expected error', () => {
    const result = err('not-found');

    expect(result).toEqual({ ok: false, error: 'not-found' });
  });
});
