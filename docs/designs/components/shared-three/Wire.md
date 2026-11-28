# Wire

Source: `src/shared/three/Wire.svelte`

## Purpose

A one pixel line through a list of world positions.

Used by: [SimulatorScene](../lesson/SimulatorScene.md), [RequestMapScene](../map/RequestMapScene.md).

## Anatomy

A 1 px `THREE.Line` named `wire`. Its geometry is disposed when it changes or unmounts.

## Props

| Prop     | Type     | Default  | Meaning                         |
| -------- | -------- | -------- | ------------------------------- |
| `points` | `Vec3[]` | required | World positions along the line. |
| `colour` | `string` | required | Line colour from the palette.   |

## States

None.

## Accessibility

Decorative.

## Tests

`src/features/map/RequestMapScene.test.ts` counts the wires.
