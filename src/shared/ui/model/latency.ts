/**
 * Selected rows from the primer's "latency numbers every programmer should know".
 */
export const LATENCIES: { name: string; nanoseconds: number }[] = [
  { name: 'L1 cache reference', nanoseconds: 0.5 },
  { name: 'L2 cache reference', nanoseconds: 7 },
  { name: 'Main memory reference', nanoseconds: 100 },
  { name: 'Read 4 KB at random from SSD', nanoseconds: 150_000 },
  { name: 'Read 1 MB in order from memory', nanoseconds: 250_000 },
  { name: 'Round trip inside one data centre', nanoseconds: 500_000 },
  { name: 'Read 1 MB in order from SSD', nanoseconds: 1_000_000 },
  { name: 'Hard disk seek', nanoseconds: 10_000_000 },
  { name: 'Packet from California to the Netherlands and back', nanoseconds: 150_000_000 },
];

const HUMAN_SECONDS_PER_NANOSECOND = 2;
const SECONDS_PER_YEAR = 31_557_600;
const LOG_OFFSET = 0.6;
const LOG_SPAN = 8.8;

const oneDecimal = (value: number) => String(Math.round(value * 10) / 10);

export function formatReal(nanoseconds: number): string {
  if (nanoseconds < 1_000) return `${nanoseconds} ns`;
  if (nanoseconds < 1_000_000) return `${nanoseconds / 1_000} µs`;
  return `${nanoseconds / 1_000_000} ms`;
}

export function formatHuman(nanoseconds: number): string {
  const seconds = nanoseconds * HUMAN_SECONDS_PER_NANOSECOND;
  if (seconds < 60) return `${oneDecimal(seconds)} s`;
  if (seconds < 3600) return `${oneDecimal(seconds / 60)} min`;
  if (seconds < 86400) return `${oneDecimal(seconds / 3600)} hours`;
  if (seconds < SECONDS_PER_YEAR) return `${oneDecimal(seconds / 86400)} days`;
  return `${oneDecimal(seconds / SECONDS_PER_YEAR)} years`;
}

/** Bar length from 0 to 1 on a base 10 logarithmic scale. */
export function barLength(nanoseconds: number): number {
  return (Math.log10(nanoseconds) + LOG_OFFSET) / LOG_SPAN;
}
