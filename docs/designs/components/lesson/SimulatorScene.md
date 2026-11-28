# SimulatorScene

Source: `src/features/lesson/components/SimulatorScene.svelte`

## Purpose

The Threlte scene of the lesson: blocks, wires and the requests currently in flight.

Used by: [SimulatorPanel](SimulatorPanel.md), through a dynamic import.  
Uses: [Block](../shared-three/Block.md), [Packet](../shared-three/Packet.md), [Wire](../shared-three/Wire.md).

## Anatomy

Six wires, seven blocks (three clients, balancer, three servers) and one packet per request in flight.

## Props

| Prop       | Type        | Default  | Meaning                        |
| ---------- | ----------- | -------- | ------------------------------ |
| `requests` | `Request[]` | required | Requests currently travelling. |
| `down`     | `number[]`  | required | Indexes of failed servers.     |

## States

A failed server uses the `down` tone.

## Accessibility

Drawn inside the canvas. See `SimulatorPanel`.

## Tests

`src/features/lesson/SimulatorScene.test.ts`.
