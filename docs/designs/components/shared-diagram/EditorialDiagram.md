# EditorialDiagram

Source: `src/shared/diagram/EditorialDiagram.svelte`

## Purpose

Draw a small architecture diagram with border-to-border orthogonal connectors, rounded elbows, masked arrow labels and up to two focal elements. It never renders below its authored width.

## Anatomy

```text
│        centred local scroller              │
│ [node] ── label ── [focal node] ── [node]   │
│ caption                                     │
```

The SVG grows uniformly on a wide panel. On a narrow panel it keeps its authored width and the local scroller starts at the horizontal centre.

## Props

- `spec` — node and edge data in a four pixel grid.

## States

| State        | Appearance                       |
| ------------ | -------------------------------- |
| primary edge | Solid connector with arrow       |
| secondary    | Dashed connector at lower weight |

## Accessibility

- `role="img"` with prefixed `<title>` and `<desc>` ids.
- Labels sit on opaque masks with a gap from the stroke.
- The local scroller is keyboard reachable.

## Tests

`src/shared/diagram/diagram.test.ts` enforces the editorial budget.
