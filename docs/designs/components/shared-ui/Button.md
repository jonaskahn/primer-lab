# Button

Source: `src/shared/ui/Button.svelte`

## Purpose

The app button. Renders a link when `href` is given. Use at most one `primary` button per view.

Used by: [PartsPanel](../lab/PartsPanel.md), [RoutingQuiz](../lesson/RoutingQuiz.md), [SimulatorPanel](../lesson/SimulatorPanel.md), [MapPage](../../pages/MapPage.md), [RequestMap](../map/RequestMap.md), [NotFoundPage](../../pages/NotFoundPage.md), [Flashcard](../review/Flashcard.md), [LatencyLadder](../review/LatencyLadder.md), [AppHeader](../shared-layout/AppHeader.md).

## Anatomy

One element: `<a>` when `href` is set, otherwise `<button type="button">`.
Height 44 px or more, side padding `--space-5`, radius `--radius-s`, weight 500.

## Props

| Prop       | Type                       | Default       | Meaning                                                               |
| ---------- | -------------------------- | ------------- | --------------------------------------------------------------------- |
| `variant`  | `'primary' \| 'secondary'` | `'secondary'` | `primary` is filled with the action red. `secondary` is outlined.     |
| `href`     | `string`                   | optional      | Turns the button into a link.                                         |
| `pressed`  | `boolean`                  | optional      | Sets `aria-pressed` and fills the button with ink. Ignored for links. |
| `onclick`  | `() => void`               | optional      | Called on click.                                                      |
| `children` | `Snippet`                  | required      | The label. Use a verb and an object, such as "Start first lesson".    |

## States

| State                    | Look                                                                            |
| ------------------------ | ------------------------------------------------------------------------------- |
| Rest                     | Outlined (secondary) or red (primary).                                          |
| Hover, fine pointer only | Lifts 1 px. Secondary gets `--color-hover`; primary mixes 14% ink into the red. |
| Pressed down             | Moves 1 px down and shrinks to 98.5%.                                           |
| `pressed` is true        | Ink fill, ground text.                                                          |
| Keyboard focus           | 2 px red ring, 2 px away.                                                       |

There is no disabled state. Hide an action that cannot be used, or explain why in text.

## Accessibility

- Native button and link semantics.
- Use at most one `primary` button in a view.

## Tests

`src/shared/ui/ui.test.ts`: reports clicks, renders a link for an address.
