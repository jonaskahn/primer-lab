# Packet

Source: `src/shared/three/Packet.svelte`

## Purpose

A request travelling between blocks. It is drawn on top of the blocks so it is never hidden.

Used by: [SimulatorScene](../lesson/SimulatorScene.md), [RequestMapScene](../map/RequestMapScene.md).

## Anatomy

A sphere with radius 0.06 named `packet`, drawn after the blocks without a depth test.

## Props

| Prop       | Type     | Default  | Meaning            |
| ---------- | -------- | -------- | ------------------ |
| `position` | `Vec3`   | required | World position.    |
| `colour`   | `string` | required | The action colour. |

## States

Moves when its parent changes `position`.

## Accessibility

Decorative. Counts and states are written in the page.

## Tests

The map and simulator scene tests count packets and watch them move.
