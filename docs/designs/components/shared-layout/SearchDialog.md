# SearchDialog

Source: `src/shared/layout/SearchDialog.svelte`

## Purpose

Searches the generated index of topics, questions, code and appendix sections, and links to the matching page.

## Anatomy

```text
┌ backdrop ───────────────────────────────┐
│ ┌ dialog ─────────────────────────────┐ │
│ │ [ Search the course ] [ Close ]     │ │
│ │ 12 matches                          │ │
│ │ Topic   Performance vs scalability  │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## Props

- `open`: whether the dialog is shown.
- `onclose`: called by Close, the backdrop and Escape.

## States

| State       | Appearance                             |
| ----------- | -------------------------------------- |
| Empty query | a short hint about the searchable text |
| No matches  | "No matches" in a live region          |
| Matches     | up to twelve result links              |

The input receives focus when the dialog opens.

## Accessibility

- The dialog has `role="dialog"`, `aria-modal` and a label.
- The match count is a polite live region.

## Tests

`src/shared/layout/layout.test.ts`, `tests/e2e/a11y.spec.ts`.
