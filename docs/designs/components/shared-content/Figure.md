# Figure

Source: `src/shared/content/components/Figure.svelte`

## Purpose

Shows a source figure with its credit line, without turning the credit into an outbound link.

## Anatomy

```text
│ ┌ image inside a local scroller ┐  │
│ caption                             │
│ Source: <name from the primer>      │
```

## Props

- `src` — local image path under `primer/`.
- `alt` — alternative text from the source.
- `caption` — short caption, optional.
- `source` — credit name, optional.

## States

| State      | Appearance             |
| ---------- | ---------------------- |
| no caption | Only image and credit  |
| no source  | Only image and caption |

## Accessibility

- Image keeps its source alt text.
- The scroller is reachable by keyboard when the image is wider than the panel.

## Tests

`src/shared/content/content.test.ts`, browser checks in `tests/e2e`.
