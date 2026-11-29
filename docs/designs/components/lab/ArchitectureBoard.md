# ArchitectureBoard

Source: `src/features/lab/components/ArchitectureBoard.svelte`

## Purpose

The diagram of the design under test, with the traffic control and the verdict.

Used by: [LabPage](../../pages/LabPage.md).  
Uses: [BoardNode](BoardNode.md), [Panel](../shared-layout/Panel.md), [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

- Top bar: traffic level (Average, 10 times, 100 times) and reads and writes a second.
- Board: an 880 by 440 flat drawing with SVG wires and HTML boxes. Boxes and wires share board-unit rectangles. It never renders below 880 px; on a narrow screen its local scroller starts centred.
- Bottom bar: the verdict sentence.

## Props

| Prop           | Type                           | Default  | Meaning                               |
| -------------- | ------------------------------ | -------- | ------------------------------------- |
| `multiplier`   | `number`                       | required | Traffic as a multiple of the average. |
| `parts`        | `Parts`                        | required | Which optional parts are added.       |
| `evaluation`   | `Evaluation`                   | required | Loads worked out by `evaluate`.       |
| `onmultiplier` | `(multiplier: number) => void` | required | Called with a new traffic level.      |

## States

| State               | Look                                   |
| ------------------- | -------------------------------------- |
| Part not added      | Dashed, faded wire and a dashed box.   |
| Part over its limit | Red 2 px border and "over limit" text. |
| All within limits   | "Every part is within its limit."      |

## Accessibility

- The verdict is a polite live region.
- The wires are hidden from assistive technology; each box is readable text.

## Tests

`LabPage.test.ts` and the board tests in `model/capacity.test.ts`.
