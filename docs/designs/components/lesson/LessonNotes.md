# LessonNotes

Source: `src/features/lesson/components/LessonNotes.svelte`

## Purpose

Three short sets of notes about load balancers, one visible at a time.

Used by: [LessonPage](../../pages/LessonPage.md).  
Uses: [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

A `SegmentedControl` (Purpose, Layers, Risks) over a bullet list. The list keeps a minimum height of 176 px so the page does not jump.

## Props

| Prop      | Type     | Default     | Meaning                                                      |
| --------- | -------- | ----------- | ------------------------------------------------------------ |
| `initial` | `NoteId` | `'purpose'` | The set shown first. Later changes to this prop are ignored. |

## States

One set visible at a time.

## Accessibility

The control is named "Notes".

## Tests

`src/features/lesson/LessonPage.test.ts`: switches notes.
