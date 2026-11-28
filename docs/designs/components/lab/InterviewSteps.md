# InterviewSteps

Source: `src/features/lab/components/InterviewSteps.svelte`

## Purpose

The primer's four interview steps applied to Pastebin, one visible at a time.

Used by: [LabPage](../../pages/LabPage.md).  
Uses: [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

A `SegmentedControl` (Scope, Design, Core, Scale) over a bullet list with a minimum height of 140 px.

## Props

| Prop     | Type                     | Default  | Meaning                    |
| -------- | ------------------------ | -------- | -------------------------- |
| `step`   | `number`                 | required | Index of the visible step. |
| `onstep` | `(step: number) => void` | required | Called with the new index. |

## States

One step visible. The lab page opens on Scale.

## Accessibility

The control is named "Interview steps".

## Tests

`src/features/lab/LabPage.test.ts`: walks through the steps.
