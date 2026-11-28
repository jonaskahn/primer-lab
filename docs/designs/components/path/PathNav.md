# PathNav

Source: `src/features/path/components/PathNav.svelte`

## Purpose

Previous and Next links that span chapter boundaries in the learning path.

## Anatomy

```text
│ ← Previous: Cache                         Next: Database → │
```

## Props

- `previous` — lesson before the current one, or null.
- `next` — lesson after the current one, or null.

## States

| State   | Appearance                        |
| ------- | --------------------------------- |
| absent  | Link is not rendered              |
| present | Underlined link with lesson title |

## Accessibility

- The pair is a labelled navigation region.

## Tests

Rendered in `LearnPage` and `ItemPage`; covered by `src/app/App.test.ts`.
