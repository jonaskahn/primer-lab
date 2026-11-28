# NavDropdown

Source: `src/shared/layout/NavDropdown.svelte`

## Purpose

One topbar menu with a button and a panel of links. Used by the app header for grouped navigation.

## Anatomy

```text
┌ button "Learn" ▾ ┐
│ ┌ panel ────────┐ │
│ │ Link          │ │
│ │ Link          │ │
│ └───────────────┘ │
└───────────────────┘
```

## Props

- `label`: the button text and the panel's group name.
- `current`: whether one of the menu's pages is the current page.
- `children`: the links in the panel.

## States

| State   | Appearance                         |
| ------- | ---------------------------------- |
| Closed  | chevron down, panel absent         |
| Open    | chevron up, panel below the button |
| Current | underline on the trigger           |

Escape and an outside click close the menu and return focus to the trigger.

## Accessibility

- The trigger exposes `aria-expanded` and `aria-haspopup`.
- The panel is a labelled group; links use `aria-current`.

## Tests

`src/shared/layout/layout.test.ts`, `tests/e2e/a11y.spec.ts`.
