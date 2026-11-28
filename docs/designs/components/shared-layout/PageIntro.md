# PageIntro

Source: `src/shared/layout/PageIntro.svelte`

## Purpose

The page heading and its one line lead, with optional actions. The `hero` size is for the map.

Used by: [LabPage](../../pages/LabPage.md), [LessonPage](../../pages/LessonPage.md), [MapPage](../../pages/MapPage.md), [NotFoundPage](../../pages/NotFoundPage.md), [ReviewPage](../../pages/ReviewPage.md).  
Uses: [Split](Split.md).

## Anatomy

A `Split` aligned at the bottom: the `h1` on the left; the lead and optional actions on the right.
The `hero` size grows the heading to as much as 64 px and limits it to 22 characters a line.

## Props

| Prop      | Type               | Default  | Meaning                                                  |
| --------- | ------------------ | -------- | -------------------------------------------------------- |
| `title`   | `string`           | required | The page heading. Name the thing; do not ask a question. |
| `lead`    | `string`           | required | One or two sentences.                                    |
| `size`    | `'page' \| 'hero'` | `'page'` | `hero` is only for the map page.                         |
| `actions` | `Snippet`          | optional | Buttons under the lead.                                  |

## States

Heading and lead rise in over 0.7 s, the lead 0.1 s later. Off under reduced motion.

## Accessibility

Each page has exactly one `h1`, which this component renders.

## Tests

`src/app/App.test.ts` reads the heading of every page.
