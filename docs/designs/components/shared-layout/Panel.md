# Panel

Source: `src/shared/layout/Panel.svelte`

## Purpose

The card surface, with optional toolbar and bottom bar. Panels are never nested.

Used by: [LabPage](../../pages/LabPage.md), [ArchitectureBoard](../lab/ArchitectureBoard.md), [LessonPage](../../pages/LessonPage.md), [SimulatorPanel](../lesson/SimulatorPanel.md), [MapPage](../../pages/MapPage.md), [RequestMap](../map/RequestMap.md), [Flashcard](../review/Flashcard.md), [UptimeCalculator](../review/UptimeCalculator.md).

## Anatomy

A card: `--color-card`, 1 px hairline, `--radius-l`. Optional top bar, content, optional bottom bar, each divided by a hairline. It grows to fill its column and settles from 98% size when it appears.

## Props

| Prop       | Type      | Default  | Meaning                        |
| ---------- | --------- | -------- | ------------------------------ |
| `label`    | `string`  | required | Accessible name of the region. |
| `toolbar`  | `Snippet` | optional | Content of the top bar.        |
| `footer`   | `Snippet` | optional | Content of the bottom bar.     |
| `children` | `Snippet` | required | The body.                      |

## States

With or without each bar. The entry animation is off under reduced motion.

## Accessibility

- A `<section>` with `aria-label`, so it is a named region.
- Never put a panel inside a panel. Use `PanelSection` to divide one.

## Tests

No direct test. Page tests render it.
