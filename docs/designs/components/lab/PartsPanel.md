# PartsPanel

Source: `src/features/lab/components/PartsPanel.svelte`

## Purpose

Switches for the optional parts, a helper button and the trade-off of the last change.

Used by: [LabPage](../../pages/LabPage.md).  
Uses: [Button](../shared-ui/Button.md), [ToggleSwitch](../shared-ui/ToggleSwitch.md).

## Anatomy

Four switches (DNS and CDN, Load balancer, Memory cache, Read replicas), the helper button and the trade-off sentence.

## Props

| Prop          | Type                     | Default  | Meaning                                |
| ------------- | ------------------------ | -------- | -------------------------------------- |
| `parts`       | `Parts`                  | required | Which parts are added.                 |
| `suggestion`  | `PartId \| null`         | required | The next part worth adding, or null.   |
| `lastChanged` | `PartId \| null`         | required | The part switched most recently.       |
| `ontoggle`    | `(part: PartId) => void` | required | Called with the part to switch.        |
| `onreset`     | `() => void`             | required | Called to restore the starting design. |

## States

| State               | Helper button        | Sentence                                        |
| ------------------- | -------------------- | ----------------------------------------------- |
| A part would help   | "Add suggested part" | Trade-off of the last change.                   |
| Nothing to add      | "Reset the board"    | Same.                                           |
| Nothing changed yet | Either               | "Switch a part on or off to see its trade-off." |

## Accessibility

The trade-off is a polite live region.

## Tests

`src/features/lab/LabPage.test.ts`.
