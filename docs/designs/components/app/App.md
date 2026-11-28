# App

Source: `src/app/App.svelte`

## Purpose

The application shell: skip button, header, the current page and the footer. On every page change it updates the document title, scrolls to the top and focuses the main region.

Used by: `src/main.ts`.  
Uses: [AppFooter](../shared-layout/AppFooter.md), [AppHeader](../shared-layout/AppHeader.md).

## Anatomy

1. Skip button, placed above the page and visible only while it has keyboard focus.
2. `AppHeader`.
3. `<main tabindex="-1">`, which holds the page of the current route inside a `{#key}` block, so every page starts fresh.
4. `AppFooter` with the note of the current page.

Routes and their pages are listed in `src/app/pages.ts`.

## Props

None.

## States

| State           | What happens                                                                      |
| --------------- | --------------------------------------------------------------------------------- |
| First load      | The page is shown. Focus is not moved.                                            |
| Route change    | The document title changes, the window scrolls to the top and `main` takes focus. |
| Unknown address | `NotFoundPage` is shown.                                                          |

## Accessibility

- The skip control is a button, not a `#main` link, because the hash router would read the link as a route.
- `main` hides its focus outline: focus moves there for screen reader and keyboard users, not as a visible target.

## Tests

`src/app/App.test.ts`: a page per route, focus and title on navigation, skip button, theme switch, one primary button per page.
