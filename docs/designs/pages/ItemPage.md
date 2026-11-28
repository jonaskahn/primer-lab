# ItemPage

Source: `src/features/path/ItemPage.svelte`

Routes: `#/practice`, `#/object`, `#/reference` · Tab title: "Interview question | Primer Lab"

## Purpose

Read one step of a worked design, one class of an object design, or one reference section, without showing the whole document at once.

## Layout

```text
│ h1 step or class title                  design title               │
│ ┌ content (8) ─────────────────────┐                               │
│ │ prose, code or tables            │                               │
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
