# AppFooter

Source: `src/shared/layout/AppFooter.svelte`

## Purpose

The single credit line required by the content licence, with an optional note about a page.

Used by: [App](../app/App.md).

## Anatomy

A hairline and one muted 14 px line: the source credit, the licence link and an optional note.

## Props

| Prop   | Type     | Default  | Meaning                                                                   |
| ------ | -------- | -------- | ------------------------------------------------------------------------- |
| `note` | `string` | optional | One sentence about the page, for example that its numbers are simplified. |

## States

With or without a note.

## Accessibility

A `<footer>` landmark with normal links. The credit is required by CC BY 4.0, so do not remove it.

## Tests

`src/shared/layout/layout.test.ts`: credit and page note.
