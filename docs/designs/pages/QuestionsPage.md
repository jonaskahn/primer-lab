# QuestionsPage

Source: `src/features/questions/QuestionsPage.svelte`

Route: `#/questions` · Tab title: "Interview questions | Primer Lab"

## Purpose

Read all eight worked system design solutions, each split into the primer's four interview steps.

## Layout

```text
│ h1 "Interview questions with solutions"         lead       │
│ ┌ Selected solution (8) ───────────────┐ ┌ Questions (4) ┐ │
│ │ Step 1 ... Step 4 ...                │ │ eight links   │ │
│ │ Previous / Next                      │ └───────────────┘ │
│ └──────────────────────────────────────┘                   │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [Panel](../components/shared-layout/Panel.md), [ContentNodes](../components/shared-content/ContentNodes.md).

## Props

None.

## States

| State             | Kept after leaving            |
| ----------------- | ----------------------------- |
| Selected question | Yes, in the hash query `name` |

## Accessibility

- Question navigation is a labelled region with `aria-current` for the selected question.
- Diagrams are images with alt text from the source.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
