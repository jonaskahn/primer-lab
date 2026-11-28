# Meter

Source: `src/shared/ui/Meter.svelte`

## Purpose

A thin horizontal bar for a value between 0 and 1. Decorative when the same value is already written next to it, which is the case everywhere in this app.

Used by: [ServerLoadList](../lesson/ServerLoadList.md), [LatencyLadder](../review/LatencyLadder.md).

## Anatomy

An 8 px track on `--color-stage` with an ink fill.

## Props

| Prop    | Type     | Default  | Meaning                                                            |
| ------- | -------- | -------- | ------------------------------------------------------------------ |
| `value` | `number` | required | Share of the bar to fill, from 0 to 1. Values outside are clamped. |

## States

Only the fill width changes.

## Accessibility

- Hidden from assistive technology. Always write the same value in words next to it.

## Tests

`src/shared/ui/ui.test.ts`: keeps the bar inside its track.
