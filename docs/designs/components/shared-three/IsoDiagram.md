# IsoDiagram

Source: `src/shared/three/IsoDiagram.svelte`

## Purpose

The flat SVG drawing of a scene, built from the same blocks and world positions as the 3D version. Used when WebGL is unavailable and while the 3D scene loads.

Used by: [SimulatorPanel](../lesson/SimulatorPanel.md), [RequestMap](../map/RequestMap.md).

## Anatomy

SVG layers in order: wires, blocks from back to front (shadow, left, right, top), packets as 6 px dots.

## Props

| Prop      | Type         | Default  | Meaning                           |
| --------- | ------------ | -------- | --------------------------------- |
| `stage`   | `Stage`      | required | View box of the drawing.          |
| `blocks`  | `IsoBlock[]` | required | Blocks to draw.                   |
| `wires`   | `Vec3[][]`   | required | Lines in world positions.         |
| `packets` | `Vec3[]`     | `[]`     | Optional dots in world positions. |

## States

| Tone      | Look                                    |
| --------- | --------------------------------------- |
| `neutral` | Three neutral faces with soft outlines. |
| `active`  | Red top.                                |
| `down`    | Dashed red outline, no fill.            |

## Accessibility

Hidden from assistive technology; `SceneStage` provides the name.

## Tests

`MapPage.test.ts` (active block) and `LessonPage.test.ts` (down server) read the `data-block` groups.
