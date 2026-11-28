/**
 * Simple spaced repetition: each rating sets how long until a card is due again.
 */
export type Rating = 'minute' | 'day' | 'fourDays';

/** Card id to the time, in milliseconds since 1970, when it is due again. */
export type Schedule = Record<string, number>;

export const RATINGS: { value: Rating; label: string; delay: number }[] = [
  { value: 'minute', label: 'Repeat in 1 minute', delay: 60_000 },
  { value: 'day', label: 'Repeat in 1 day', delay: 86_400_000 },
  { value: 'fourDays', label: 'Repeat in 4 days', delay: 4 * 86_400_000 },
];

/** A new schedule with the card moved into the future. */
export function rateCard(
  schedule: Schedule,
  cardId: string,
  rating: Rating,
  now: number,
): Schedule {
  const delay = RATINGS.find((candidate) => candidate.value === rating)?.delay ?? 0;
  return { ...schedule, [cardId]: now + delay };
}

/** Cards that are due, longest overdue first. Cards never rated come in deck order. */
export function dueCards(cardIds: readonly string[], schedule: Schedule, now: number): string[] {
  return cardIds
    .filter((id) => (schedule[id] ?? 0) <= now)
    .sort((a, b) => (schedule[a] ?? 0) - (schedule[b] ?? 0));
}

/** When the next card becomes due, or null for an empty deck. */
export function nextDueAt(cardIds: readonly string[], schedule: Schedule): number | null {
  if (cardIds.length === 0) return null;
  return Math.min(...cardIds.map((id) => schedule[id] ?? 0));
}

/** A waiting time rounded up to whole minutes, hours or days. */
export function formatWait(milliseconds: number): string {
  const units: [number, string][] = [
    [86_400_000, 'day'],
    [3_600_000, 'hour'],
    [60_000, 'minute'],
  ];
  const [size, name] = units.find(([unit]) => milliseconds > unit) ?? [60_000, 'minute'];
  const count = Math.max(1, Math.ceil(milliseconds / size));
  return `${count} ${name}${count === 1 ? '' : 's'}`;
}

export function isSchedule(value: unknown): value is Schedule {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((due) => typeof due === 'number')
  );
}
