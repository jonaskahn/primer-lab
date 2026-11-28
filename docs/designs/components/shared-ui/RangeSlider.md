# RangeSlider

Source: `src/shared/ui/RangeSlider.svelte`

## Purpose

A labelled native range input with a readable value next to it.

Used by: [SimulatorPanel](../lesson/SimulatorPanel.md).

## Anatomy

A `<label>` row: name, native range input (140 px wide, 44 px high), value text.

## Props

| Prop        | Type                      | Default  | Meaning                                                              |
| ----------- | ------------------------- | -------- | -------------------------------------------------------------------- |
| `label`     | `string`                  | required | The name of the setting.                                             |
| `min`       | `number`                  | required | Lowest value.                                                        |
| `max`       | `number`                  | required | Highest value.                                                       |
| `value`     | `number`                  | required | Current value.                                                       |
| `valueText` | `string`                  | required | The value in words, shown and announced.                             |
| `onchange`  | `(value: number) => void` | required | Called with a number while the learner drags or uses the arrow keys. |

## States

Native input states. The thumb and track use the action red as `accent-color`.

## Accessibility

- The wrapping label names the input.
- `aria-valuetext` carries the unit, for example "4 a second".

## Tests

`src/shared/ui/ui.test.ts`: describes its value.
