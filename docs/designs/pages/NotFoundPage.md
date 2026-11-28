# NotFoundPage

Source: `src/features/not-found/NotFoundPage.svelte`

Route: any unknown address · Tab title: "Page not found | Primer Lab" · No mockup

## Purpose

Tell the learner the address is wrong and give one way back.

## Layout

```text
│ h1 "Page not found"                    lead            │
│                                        [Open the learning map]
```

96 px of space above and below. Components: [PageIntro](../components/shared-layout/PageIntro.md), [Button](../components/shared-ui/Button.md).

## Props

None.

## States

One state. No navigation link is marked as current.

## Accessibility

One `h1` and one clearly named primary link.

## Tests

`src/app/App.test.ts` and `src/shared/router/route.test.ts`.
