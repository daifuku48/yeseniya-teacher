import { describe, expect, it } from 'vitest';
import { splitByAccent } from './highlight';

describe('splitByAccent', () => {
  it('marks the accent fragment inside the text', () => {
    expect(splitByAccent('Lorem ipsum dolor', 'ipsum')).toEqual([
      { text: 'Lorem ', isAccent: false },
      { text: 'ipsum', isAccent: true },
      { text: ' dolor', isAccent: false },
    ]);
  });

  it('returns the whole text when accent is missing or not found', () => {
    expect(splitByAccent('Lorem', 'xyz')).toEqual([{ text: 'Lorem', isAccent: false }]);
    expect(splitByAccent('Lorem')).toEqual([{ text: 'Lorem', isAccent: false }]);
  });
});
