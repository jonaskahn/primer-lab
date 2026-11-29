# ItemPage

Source: `src/features/path/ItemPage.svelte`

Routes: `#/practice`, `#/object`, `#/reference` · Tab title: "Interview question | Primer Lab"

## Purpose

Read a worked design or object design in the same top-down order as a topic lesson: key points, explanation and mechanism, a visual, the worked steps or classes, then trade-offs, use cases, an example and resources. Reference sections remain plain reference pages.

## Layout

```text
│ h1 facet, step or class title             design title               │
│ ┌ content (8) ─────────────────────┐                               │
│ │ prose, visual, code or tables    │                               │
│ └──────────────────────────────────┘                               │
│ step links                                                          │
│ Previous lesson                         Next lesson                │
```

Components: PageIntro, Panel, PanelSection, ContentNodes, PathNav, Button.

## Props

None.

## States

| State | Kept after leaving    |
| ----- | --------------------- |
| Step  | Yes, in the hash path |

## Accessibility

- Step links use `aria-current="step"`.
- Code is readable with the keyboard through a labelled region.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
