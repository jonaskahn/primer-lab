# TimelinePicker

Source: `src/features/map/components/TimelinePicker.svelte`

## Purpose

Study advice that depends on how much time is left before the interview.

Used by: [MapPage](../../pages/MapPage.md).  
Uses: [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

Heading "Time before the interview", a three way `SegmentedControl` (Short, Medium, Long) and one sentence of advice.

## Props

| Prop       | Type                          | Default  | Meaning                     |
| ---------- | ----------------------------- | -------- | --------------------------- |
| `value`    | `TimelineId`                  | required | The chosen timeline.        |
| `onchange` | `(value: TimelineId) => void` | required | Called with the new choice. |

## States

One advice sentence per choice. The map page starts on Medium.

## Accessibility

The control is named after the heading.

## Tests

`src/features/map/MapPage.test.ts`: changes the advice.
