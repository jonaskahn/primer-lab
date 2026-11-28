# Block

Source: `src/shared/three/Block.svelte`

## Purpose

One isometric block in a Threlte scene, with its contact shadow. The active block lifts and takes the accent colour on top. A block that is down is drawn as a red wire frame.

Used by: [SimulatorScene](../lesson/SimulatorScene.md), [RequestMapScene](../map/RequestMapScene.md).

## Anatomy

- A flat contact shadow on the ground, offset 16 px right and 8 px down in stage terms.
- A group named after the block id, holding either a rounded box (corner radius 0.05) with per face vertex colours, or an edge frame.

No lights are used. Faces get their colour from `paintFaces`.

## Props

| Prop      | Type           | Default  | Meaning                                        |
| --------- | -------------- | -------- | ---------------------------------------------- |
| `stage`   | `Stage`        | required | Needed to convert stage pixels to world units. |
| `block`   | `IsoBlock`     | required | Position, size, id and tone.                   |
| `palette` | `ScenePalette` | required | Theme colours read from CSS.                   |

## States

| Tone      | Look                                                                                       |
| --------- | ------------------------------------------------------------------------------------------ |
| `neutral` | Three neutral faces.                                                                       |
| `active`  | Lifted by 0.1 units with a red top. The lift eases in, or is instant under reduced motion. |
| `down`    | Red frame only.                                                                            |

## Accessibility

Inside a canvas, so every state shown here must also be written in the page.

## Tests

`src/features/map/RequestMapScene.test.ts` and `src/features/lesson/SimulatorScene.test.ts` check names, vertex colours and the down frame.
