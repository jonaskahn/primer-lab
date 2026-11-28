# TopologyFigure

Source: `src/shared/three/TopologyFigure.svelte`

## Purpose

Show one topic diagram with a pause control, HTML labels and an SVG fallback generated from the same spec.

## Anatomy

```text
│ ┌ panel toolbar: summary, Pause ┐ │
│ │ stage with blocks and labels  │ │
│ └───────────────────────────────┘ │
```

## Props

- `spec` — topology data in stage pixels.

## States

| State    | Appearance                     |
| -------- | ------------------------------ |
| moving   | Packet loops through the nodes |
| paused   | No motion; same static diagram |
| no WebGL | SVG fallback                   |

## Accessibility

- The stage has a text label describing the diagram.
- Motion stops under reduced motion and can be paused with a button.

## Tests

`src/shared/three/*.test.ts`, `tests/e2e/smoke.spec.ts`.
