# BoardNode

Source: `src/features/lab/components/BoardNode.svelte`

## Purpose

One box on the architecture board. Its state is shown by border style and by words.

Used by: [ArchitectureBoard](ArchitectureBoard.md).

## Anatomy

A box 19% of the board wide, centred on its point: title (weight 500) over a 14 px note.

## Props

| Prop   | Type            | Default  | Meaning                              |
| ------ | --------------- | -------- | ------------------------------------ |
| `node` | `BoardNodeView` | required | Id, title, note, state and position. |

## States

| State  | Look                                                  |
| ------ | ----------------------------------------------------- |
| `on`   | Solid hairline on card colour.                        |
| `off`  | Dashed border, stage colour, muted text, "not added". |
| `over` | 2 px red border. The note says "over limit".          |

## Accessibility

State is shown by border style and words, never by colour alone.

## Tests

`src/features/lab/model/capacity.test.ts` checks the states and notes it receives.
