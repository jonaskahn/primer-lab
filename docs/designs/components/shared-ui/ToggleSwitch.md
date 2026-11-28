# ToggleSwitch

Source: `src/shared/ui/ToggleSwitch.svelte`

## Purpose

A full width on and off row. The whole row is the control.

Used by: [PartsPanel](../lab/PartsPanel.md).

## Anatomy

A full width row, 48 px high, with a hairline below. The label is on the left and a 44 by 24 px track on the right.

## Props

| Prop       | Type                         | Default  | Meaning                                                           |
| ---------- | ---------------------------- | -------- | ----------------------------------------------------------------- |
| `label`    | `string`                     | required | The visible and accessible name.                                  |
| `checked`  | `boolean`                    | required | Whether the switch is on.                                         |
| `onchange` | `(checked: boolean) => void` | required | Called with the opposite of `checked`. The parent owns the state. |

## States

| State | Look                                       |
| ----- | ------------------------------------------ |
| Off   | Outlined track, muted knob on the left.    |
| On    | Ink track, ground knob 20 px to the right. |

## Accessibility

- `role="switch"` with `aria-checked`. The whole row is the control.
- On and off differ by knob position, not by colour alone.

## Tests

`src/shared/ui/ui.test.ts`: asks for the opposite state.
