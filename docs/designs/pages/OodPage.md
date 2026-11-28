# OodPage

Source: `src/features/ood/OodPage.svelte`

Route: `#/ood` · Tab title: "Object-oriented design | Primer Lab"

## Purpose

Read the six object-oriented design solutions with their Python reference implementations.

## Layout

```text
│ h1 "Object-oriented design"                      lead      │
│ ┌ Selected solution (8) ───────────────┐ ┌ Solutions (4) ┐ │
│ │ Python source in a scrollable pre    │ │ six links     │ │
│ └──────────────────────────────────────┘ └───────────────┘ │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [Panel](../components/shared-layout/Panel.md).

## Props

None.

## States

| State             | Kept after leaving          |
| ----------------- | --------------------------- |
| Selected solution | Yes, in the hash query `id` |

## Accessibility

- The solution list is a labelled navigation region.
- Code is plain text in a `pre` element, readable by screen readers.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
