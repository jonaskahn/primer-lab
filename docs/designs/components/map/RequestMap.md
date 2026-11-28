# RequestMap

Source: `src/features/map/components/RequestMap.svelte`

## Purpose

The map panel: the scene, a label button for every block and the control that pauses motion.

Used by: [MapPage](../../pages/MapPage.md).  
Uses: [RequestMapScene](RequestMapScene.md), [Panel](../shared-layout/Panel.md), [BlockHitAreas](../shared-three/BlockHitAreas.md), [IsoDiagram](../shared-three/IsoDiagram.md), [SceneStage](../shared-three/SceneStage.md), [StageAnchor](../shared-three/StageAnchor.md), [Button](../shared-ui/Button.md).

## Anatomy

- Top bar: "The path of one request" and the motion button.
- `SceneStage` with `RequestMapScene`, or `IsoDiagram` as fallback.
- Overlay: `BlockHitAreas` and nine label buttons, one above each block.

## Props

| Prop       | Type                      | Default  | Meaning                                   |
| ---------- | ------------------------- | -------- | ----------------------------------------- |
| `selected` | `MapNodeId`               | required | Id of the highlighted block.              |
| `onselect` | `(id: MapNodeId) => void` | required | Called when a label or a block is picked. |

## States

| State          | Look                                                    |
| -------------- | ------------------------------------------------------- |
| Moving         | Three packets loop along their routes.                  |
| Paused         | Packets stay still. Starts paused under reduced motion. |
| Selected block | Raised with a red top; its label is filled with ink.    |

## Accessibility

- Label buttons have `aria-pressed` and are the keyboard route to every block.
- The motion button changes its text between "Pause motion" and "Play motion".

## Tests

`src/features/map/MapPage.test.ts`.

## Known limits

The SVG fallback draws no packets, so without WebGL the motion button has no visible effect.
