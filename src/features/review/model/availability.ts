/**
 * Availability arithmetic from the primer. Availability is a fraction between 0 and 1.
 */
const SECONDS_PER_YEAR = 365.2425 * 86400;

export const AVAILABILITY_OPTIONS = [
  { value: 0.99, label: '99%' },
  { value: 0.999, label: '99.9%' },
  { value: 0.9999, label: '99.99%' },
];

/** Both services must be up. */
export function inSequence(first: number, second: number): number {
  return first * second;
}

/** At least one service must be up. */
export function inParallel(first: number, second: number): number {
  return 1 - (1 - first) * (1 - second);
}

export function yearlyDowntimeSeconds(availability: number): number {
  return (1 - availability) * SECONDS_PER_YEAR;
}

const oneDecimal = (value: number) => String(Math.round(value * 10) / 10);

/** A duration in the largest unit that keeps the number at 1 or more. */
export function formatDuration(seconds: number): string {
  if (seconds >= 86400) return `${oneDecimal(seconds / 86400)} days`;
  if (seconds >= 3600) return `${oneDecimal(seconds / 3600)} hours`;
  if (seconds >= 60) return `${oneDecimal(seconds / 60)} minutes`;
  return `${oneDecimal(seconds)} seconds`;
}

export function formatPercent(availability: number): string {
  return `${Number((availability * 100).toFixed(6))}%`;
}
