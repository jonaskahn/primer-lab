# TopologyScene

Source: `src/shared/three/TopologyScene.svelte`

## Purpose

Draw a small topology as isometric blocks, wires and one moving packet from a data spec.

## Anatomy

```text
│ wire ─ block ─ wire ─ block │
│          ● packet            │
```

## Props

- `spec` — topology data in stage pixels.
- `moving` — whether the packet advances.

## States

| State  | Appearance                       |
| ------ | -------------------------------- |
| moving | Packet follows the authored path |
| paused | Packet holds its position        |

## Accessibility

The scene sits behind an SVG fallback with the same meaning; see TopologyFigure.

## Tests

`src/shared/three/*.test.ts`, browser checks in `tests/e2e`.
