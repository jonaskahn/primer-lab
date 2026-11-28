import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadJson, saveJson } from './storage';

const isNumber = (value: unknown): value is number => typeof value === 'number';

describe('storage', () => {
  beforeEach(() => localStorage.clear());

  it('saves and loads a value under the app prefix', () => {
    saveJson('count', 3);
    expect(localStorage.getItem('primer-lab:count')).toBe('3');
    expect(loadJson('count', 0, isNumber)).toBe(3);
  });

  it('falls back when the value is missing, broken or the wrong shape', () => {
    expect(loadJson('missing', 7, isNumber)).toBe(7);
    localStorage.setItem('primer-lab:broken', '{');
    expect(loadJson('broken', 7, isNumber)).toBe(7);
    saveJson('text', 'three');
    expect(loadJson('text', 7, isNumber)).toBe(7);
  });

  it('does not throw when storage refuses writes', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(() => saveJson('count', 1)).not.toThrow();
  });
});
