# Split

Source: `src/shared/layout/Split.svelte`

## Purpose

The one page grid: twelve columns split eight and four, stacked below 1024 pixels.

Used by: [LabPage](../../pages/LabPage.md), [LessonPage](../../pages/LessonPage.md), [MapPage](../../pages/MapPage.md), [ReviewPage](../../pages/ReviewPage.md), [PageIntro](PageIntro.md).

## Anatomy

The one page grid: 12 columns, 24 px gap. `major` spans 8 and `minor` spans 4. Below 1024 px both span 12 and stack in that order.

## Props

| Prop    | Type                 | Default     | Meaning                                                                   |
| ------- | -------------------- | ----------- | ------------------------------------------------------------------------- |
| `align` | `'stretch' \| 'end'` | `'stretch'` | `stretch` makes both columns the same height. `end` aligns their bottoms. |
| `major` | `Snippet`            | required    | The wide column.                                                          |
| `minor` | `Snippet`            | required    | The narrow column.                                                        |

## States

Two columns or stacked, by width.

## Accessibility

Reading order matches the source order in both layouts.

## Tests

No direct test. Layout needs a browser.
