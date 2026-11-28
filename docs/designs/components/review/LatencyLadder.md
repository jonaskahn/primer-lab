# LatencyLadder

Source: `src/features/review/components/LatencyLadder.svelte`

## Purpose

Nine latency numbers on a logarithmic scale, in real time or stretched to human time.

Used by: [ReviewPage](../../pages/ReviewPage.md).  
Uses: [Button](../shared-ui/Button.md), [Meter](../shared-ui/Meter.md).

## Anatomy

A heading with the scale button, a sentence about the scale and nine rows: name, bar, time. Under 640 px the bar moves to its own line.

## Props

None.

## States

| State      | Button           | Times                                      |
| ---------- | ---------------- | ------------------------------------------ |
| Real time  | "See human time" | ns, µs, ms                                 |
| Human time | "See real time"  | seconds to years, with 0.5 ns shown as 1 s |

## Accessibility

An ordered list. Every time is text; bars are decoration on a log scale.

## Tests

`ReviewPage.test.ts` and the latency tests in `model/review.test.ts`.
