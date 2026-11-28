# LinkRows

Source: `src/shared/ui/LinkRows.svelte`

## Purpose

A list of links separated by hairlines.

Used by: [QuestionList](../map/QuestionList.md), [TopicColumns](../map/TopicColumns.md).

## Anatomy

A list with a hairline above and under every row. Rows are 52 px or more.

## Props

| Prop    | Type                                         | Default  | Meaning                                                                          |
| ------- | -------------------------------------------- | -------- | -------------------------------------------------------------------------------- |
| `links` | `readonly { label: string; href: string }[]` | required | Label and address of each row. Labels must be unique, because they key the list. |

## States

The underline appears on hover.

## Accessibility

A plain list of links.

## Tests

No direct test. The data it shows is checked in `src/features/map/model/map.test.ts`.
