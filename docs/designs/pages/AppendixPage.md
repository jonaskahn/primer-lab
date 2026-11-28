# AppendixPage

Source: `src/features/appendix/AppendixPage.svelte`

Route: `#/appendix` · Tab title: "Appendix | Primer Lab"

## Purpose

Read the primer appendix: powers of two, latency numbers, extra questions, architectures and engineering blogs.

## Layout

```text
│ h1 "Appendix"                                    lead      │
│ ┌ Selected section (8) ────────────────┐ ┌ Sections (4) ┐  │
│ │ generated prose, tables and links    │ │ seven links  │  │
│ └──────────────────────────────────────┘ └──────────────┘  │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [Panel](../components/shared-layout/Panel.md), [ContentNodes](../components/shared-content/ContentNodes.md).

## Props

None.

## States

| State            | Kept after leaving               |
| ---------------- | -------------------------------- |
| Selected section | Yes, in the hash query `section` |

## Accessibility

- The section list is a labelled navigation region.
- Tables use column headers and scroll sideways when narrow.

## Tests

`src/app/App.test.ts`, `tests/e2e/pages.ts`.
