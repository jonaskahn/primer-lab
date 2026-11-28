# PathPage

Source: `src/features/path/PathPage.svelte`

Route: `#/path` · Tab title: "Learning path | Primer Lab"

## Purpose

Show the eight chapters in order, the learner's depth choice and a link to the next unfinished lesson.

## Layout

```text
│ h1 "Your learning path"                     lead, Continue button │
│ ┌ Chapters (8) ───────────────────┐ ┌ Your plan (4) ───────────┐ │
│ │ ordered chapter rows            │ │ progress, depth, reset   │ │
│ └──────────────────────────────────┘ └──────────────────────────┘ │
```

Components: PageIntro, Split, Panel, PanelSection, Button.

## Props

None.

## States

| State    | Kept after leaving                             |
| -------- | ---------------------------------------------- |
| Depth    | Yes, in `localStorage` under `primer-lab:path` |
| Progress | Yes, in the same record                        |

## Accessibility

- Depth buttons expose `aria-pressed` and are a labelled group.
- Chapter links are real links with visible progress text.

## Tests

`src/app/App.test.ts`, `src/shared/state/progress.test.ts`, `tests/e2e/pages.ts`.
