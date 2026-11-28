# RequestMapScene

Source: `src/features/map/components/RequestMapScene.svelte`

## Purpose

The Threlte scene of the request map: blocks, wires and packets that loop along three routes.

Used by: [RequestMap](RequestMap.md), through a dynamic import.  
Uses: [Block](../shared-three/Block.md), [Packet](../shared-three/Packet.md), [Wire](../shared-three/Wire.md).

## Anatomy

Eight wires, nine blocks and three packets. A frame task adds elapsed time, and packet positions are derived from it.

## Props

| Prop       | Type        | Default  | Meaning                      |
| ---------- | ----------- | -------- | ---------------------------- |
| `selected` | `MapNodeId` | required | Id of the active block.      |
| `moving`   | `boolean`   | required | Whether the frame task runs. |

## States

Moving or paused.

## Accessibility

Drawn inside the canvas. See `RequestMap`.

## Tests

`src/features/map/RequestMapScene.test.ts`.
