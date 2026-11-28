# AppHeader

Source: `src/shared/layout/AppHeader.svelte`

## Purpose

Product mark, main navigation and the theme switch.

Used by: [App](../app/App.md).  
Uses: [BrandMark](BrandMark.md), [Button](../shared-ui/Button.md).

## Anatomy

One row inside `.wrap`, 72 px high: `BrandMark`, main navigation (from the route table), theme button. A hairline closes the header. The row wraps on narrow screens.

## Props

| Prop            | Type         | Default  | Meaning                                                 |
| --------------- | ------------ | -------- | ------------------------------------------------------- |
| `current`       | `RouteId`    | required | The route being shown, which marks one navigation link. |
| `themeName`     | `Theme`      | required | The active theme. The button names the other one.       |
| `ontoggletheme` | `() => void` | required | Called when the theme button is pressed.                |

## States

| State         | Look                           |
| ------------- | ------------------------------ |
| Current page  | 2 px ink line under the link.  |
| Hover         | 2 px soft line under the link. |
| Unknown route | No link is marked.             |

## Accessibility

- `<nav aria-label="Main">`; the current link has `aria-current="page"`.
- The theme button says what it will do: "Use night theme" or "Use paper theme".

## Tests

`src/shared/layout/layout.test.ts` and `src/app/App.test.ts`.
