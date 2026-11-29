# LearnPage

Source: `src/features/path/LearnPage.svelte`

Route: `#/learn/<topic>[/<block>]` · Tab title: "Lesson | Primer Lab"

## Purpose

Read one lesson block at a time, with authored facets around the primer prose, bound visuals, video notes where relevant, completion and navigation across chapter boundaries.

## Layout

```text
│ breadcrumb                                                        │
│ h1 block title                          lesson title              │
│ ┌ lesson block (8) ──────────────────┐                            │
│ │ part n of m · reading time         │                            │
│ │ prose, figures, video note         │                            │
│ │ Mark as done · Previous · Next     │                            │
│ └─────────────────────────────────────┘                            │
│ Previous lesson                          Next lesson              │
```

Components: PageIntro, Panel, PanelSection, Button, ContentNodes, VideoNote, PathNav.

## Props

None.

## States

| State         | Kept after leaving                             |
| ------------- | ---------------------------------------------- |
| Block         | Yes, in the hash path                          |
| Completion    | Yes, in `localStorage` under `primer-lab:path` |
| Video playing | No; reset when the page changes                |

## Accessibility

- Breadcrumb is text; all navigation uses labelled links.
- Video note states in words that YouTube opens on play.
- Reading time is labelled as an estimate.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
