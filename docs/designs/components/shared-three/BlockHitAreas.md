# BlockHitAreas

Source: `src/shared/three/BlockHitAreas.svelte`

## Purpose

Invisible click targets laid exactly over the blocks, so a block can be picked in the 3D scene and in the SVG fallback alike. Pointer only: keyboard users use the label buttons.

Used by: [RequestMap](../map/RequestMap.md).

## Anatomy

An SVG over the picture with the same view box. Each block has three transparent polygons (top, left, right), ordered back to front.

## Props

| Prop     | Type                   | Default  | Meaning                        |
| -------- | ---------------------- | -------- | ------------------------------ |
| `stage`  | `Stage`                | required | Size of the flat drawing.      |
| `blocks` | `IsoBlock[]`           | required | The blocks that can be picked. |
| `onpick` | `(id: string) => void` | required | Called with the block id.      |

## States

A pointer cursor over a block. Only the block shapes take clicks; the rest of the SVG lets them through.

## Accessibility

- Pointer shortcut only. The shapes are `aria-hidden` and not focusable.
- Always offer a real button for the same action, as the map labels do.

## Tests

`src/features/map/MapPage.test.ts`: selects a block when its shape is clicked.
