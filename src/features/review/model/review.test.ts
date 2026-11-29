import { describe, expect, it } from 'vitest';
import {
  formatDuration,
  formatPercent,
  inParallel,
  inSequence,
  yearlyDowntimeSeconds,
} from './availability';
import { barLength, formatHuman, formatReal, LATENCIES } from '$shared/ui/model/latency';
import { dueCards, formatWait, isSchedule, nextDueAt, rateCard } from './schedule';

describe('availability', () => {
  it('matches the worked example for two 99.9% services', () => {
    expect(formatPercent(inSequence(0.999, 0.999))).toBe('99.8001%');
    expect(formatPercent(inParallel(0.999, 0.999))).toBe('99.9999%');
    expect(formatDuration(yearlyDowntimeSeconds(inSequence(0.999, 0.999)))).toBe('17.5 hours');
    expect(formatDuration(yearlyDowntimeSeconds(inParallel(0.999, 0.999)))).toBe('31.6 seconds');
  });

  it('picks a readable unit', () => {
    expect(formatDuration(3 * 86400)).toBe('3 days');
    expect(formatDuration(90)).toBe('1.5 minutes');
  });
});

describe('latency', () => {
  it('formats real time', () => {
    expect(LATENCIES.map((row) => formatReal(row.nanoseconds))).toEqual([
      '0.5 ns',
      '7 ns',
      '100 ns',
      '150 µs',
      '250 µs',
      '500 µs',
      '1 ms',
      '10 ms',
      '150 ms',
    ]);
  });

  it('stretches one L1 reference to one second', () => {
    expect(formatHuman(0.5)).toBe('1 s');
    expect(formatHuman(100)).toBe('3.3 min');
    expect(formatHuman(10_000)).toBe('5.6 hours');
    expect(formatHuman(500_000)).toBe('11.6 days');
    expect(formatHuman(150_000_000)).toBe('9.5 years');
  });

  it('keeps every bar visible and inside its track', () => {
    for (const row of LATENCIES) {
      expect(barLength(row.nanoseconds)).toBeGreaterThan(0);
      expect(barLength(row.nanoseconds)).toBeLessThanOrEqual(1);
    }
  });
});

describe('schedule', () => {
  const ids = ['a', 'b', 'c'];
  const now = 1_000_000;

  it('removes a rated card until its delay has passed', () => {
    const schedule = rateCard({}, 'a', 'minute', now);
    expect(dueCards(ids, schedule, now)).toEqual(['b', 'c']);
    expect(dueCards(ids, schedule, now + 60_000)).toEqual(['b', 'c', 'a']);
  });

  it('reports when the next card is due', () => {
    expect(nextDueAt(['a'], rateCard({}, 'a', 'day', now))).toBe(now + 86_400_000);
    expect(nextDueAt([], {})).toBeNull();
  });

  it.each([
    [0, '1 minute'],
    [59_000, '1 minute'],
    [61_000, '2 minutes'],
    [3_600_000, '60 minutes'],
    [86_400_000, '24 hours'],
    [4 * 86_400_000, '4 days'],
  ])('describes a wait of %i ms as %s', (wait, text) => {
    expect(formatWait(wait)).toBe(text);
  });

  it('validates stored data', () => {
    expect(isSchedule({ a: 1 })).toBe(true);
    expect(isSchedule({ a: 'soon' })).toBe(false);
    expect(isSchedule([1])).toBe(false);
    expect(isSchedule(null)).toBe(false);
  });
});
