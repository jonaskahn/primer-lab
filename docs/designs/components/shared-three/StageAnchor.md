# StageAnchor

Source: `src/shared/three/StageAnchor.svelte`

## Purpose

Centres HTML content on a stage pixel position, scaling with the stage.

Used by: [SimulatorPanel](../lesson/SimulatorPanel.md), [RequestMap](../map/RequestMap.md).

## Anatomy

An absolutely placed box, centred on a stage point given as percentages, so it scales with the stage. Content does not wrap.

## Props

| Prop       | Type      | Default  | Meaning                               |
| ---------- | --------- | -------- | ------------------------------------- |
| `stage`    | `Stage`   | required | Size of the flat drawing.             |
| `point`    | `Point`   | required | Where the centre of the content goes. |
| `children` | `Snippet` | required | The label or button.                  |

## States

None.

## Accessibility

Adds no semantics. The child element decides them.

## Tests

`map.test.ts` checks that every map label point is inside the stage.
