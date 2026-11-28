# ContentNodes

Source: `src/shared/content/components/ContentNodes.svelte`

## Purpose

Renders the generated node tree as headings, prose, quotes, lists, code, tables and diagrams.

## Anatomy

```text
h3 · heading
paragraph with inline links and code
- list item
> quotation
┌ pre ─────────┐
│ code         │
└──────────────┘
┌ table ───────┐
│ th · td      │
└──────────────┘
```

## Props

- `nodes`: the generated nodes to render.

## States

| State      | Appearance                          |
| ---------- | ----------------------------------- |
| Long code  | scrolls sideways inside the pre     |
| Wide table | scrolls sideways inside its wrapper |
| Image      | scales to the panel width           |

## Accessibility

- Headings keep the level from the source document.
- Tables use a column header row.

## Tests

`src/shared/content/content.test.ts`, `tests/e2e/a11y.spec.ts`.
