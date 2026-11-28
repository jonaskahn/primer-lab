# PanelSection

Source: `src/shared/layout/PanelSection.svelte`

## Purpose

One block of a side panel, separated from its neighbours by a hairline.

Used by: [LabPage](../../pages/LabPage.md), [LessonPage](../../pages/LessonPage.md), [MapPage](../../pages/MapPage.md), [UptimeCalculator](../review/UptimeCalculator.md).

## Anatomy

A block with 24 px by 32 px padding, an optional `h2` title and a hairline below (except the last one).

## Props

| Prop       | Type      | Default  | Meaning                             |
| ---------- | --------- | -------- | ----------------------------------- |
| `title`    | `string`  | optional | Optional heading.                   |
| `grow`     | `boolean` | `false`  | Takes the free height of the panel. |
| `children` | `Snippet` | required | The content.                        |

## States

None.

## Accessibility

The title is a real heading, so screen reader users can jump between sections.

## Tests

No direct test. Page tests render it.
