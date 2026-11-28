# SegmentedControl

Source: `src/shared/ui/SegmentedControl.svelte`

## Purpose

A small set of exclusive choices shown side by side. The selected choice is filled with ink.

Used by: [ArchitectureBoard](../lab/ArchitectureBoard.md), [InterviewSteps](../lab/InterviewSteps.md), [LessonNotes](../lesson/LessonNotes.md), [SimulatorPanel](../lesson/SimulatorPanel.md), [TimelinePicker](../map/TimelinePicker.md), [UptimeCalculator](../review/UptimeCalculator.md).

## Anatomy

A bordered group (`--radius-m`) of buttons with 4 px padding and gaps. Buttons wrap onto new lines on narrow screens.

## Props

| Prop       | Type                                         | Default  | Meaning                                                   |
| ---------- | -------------------------------------------- | -------- | --------------------------------------------------------- |
| `label`    | `string`                                     | required | Accessible name of the group.                             |
| `options`  | `readonly { value: Value; label: string }[]` | required | The choices, in display order. `value` must be unique.    |
| `value`    | `Value`                                      | required | The selected value.                                       |
| `onchange` | `(value: Value) => void`                     | required | Called with the clicked value. The parent owns the state. |

## States

| State    | Look                   |
| -------- | ---------------------- |
| Rest     | No fill.               |
| Hover    | `--color-hover` fill.  |
| Selected | Ink fill, ground text. |

## Accessibility

- `role="group"` with a name; each choice is a button with `aria-pressed`.
- Every choice is reachable with Tab and is 44 px high.

## Tests

`src/shared/ui/ui.test.ts`: marks the selected option and reports a new choice.
