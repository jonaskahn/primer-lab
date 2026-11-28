/**
 * Safe access to localStorage. Storage can be missing, blocked or full, and the app
 * must keep working in all three cases.
 */
const PREFIX = 'primer-lab:';

/** Reads a stored value, returning `fallback` when it is absent, unreadable or invalid. */
export function loadJson<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

/** Stores a value. Failures are ignored because persistence is a convenience here. */
export function saveJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    return;
  }
}
