# EditorialDiagram

Source: `src/shared/diagram/EditorialDiagram.svelte`

## Purpose

Draw a small architecture diagram with orthogonal connectors, masked arrow labels and one focal element.

## Anatomy

```text
│ [node] ── label ── [focal node] ── [node] │
│ caption                                   │
```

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
