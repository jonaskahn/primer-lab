# TopicsPage

Source: `src/features/topics/TopicsPage.svelte`

Route: `#/topics` · Tab title: "System design topics | Primer Lab"

## Purpose

Read every system design topic from the primer in the app, with an interview approach panel and previous/next navigation.

## Layout

```text
│ h1 "System design topics"                lead              │
│ ┌ Selected topic (8) ──────────────┐ ┌ Interview approach │ │
│ │ generated prose, lists, diagrams │ └────────────────────┘ │
│ │ Previous / Next                  │ ┌ All topics (4) ────┐ │
│ └──────────────────────────────────┘ │ link list          │ │
│                                      └────────────────────┘ │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [Panel](../components/shared-layout/Panel.md), [ContentNodes](../components/shared-content/ContentNodes.md).

## Props

None.

## States

| State          | Kept after leaving               |
| -------------- | -------------------------------- |
| Selected topic | Yes, in the hash query `section` |

The page re-reads the hash query, so deep links and browser history open the right topic.

## Accessibility

- The topic list and pager are labelled navigation regions.
- The current topic is marked with `aria-current="page"`.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
