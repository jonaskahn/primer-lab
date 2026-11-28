# TopicIllustration

Source: `src/features/topics/components/TopicIllustration.svelte`

## Purpose

A compact interactive 3D illustration of the current topic. A learner picks a destination and watches one request travel there.

Used by: [TopicsPage](../../pages/TopicsPage.md).  
Uses: [TopicScene](TopicScene.md), [Panel](../shared-layout/Panel.md), [BlockHitAreas](../shared-three/BlockHitAreas.md), [IsoDiagram](../shared-three/IsoDiagram.md), [SceneStage](../shared-three/SceneStage.md), [StageAnchor](../shared-three/StageAnchor.md), [Button](../shared-ui/Button.md).

## Anatomy

- Toolbar with the heading "Where a request goes" and the motion button.
- `SceneStage` with `TopicScene`, or `IsoDiagram` as fallback.
- Overlay with hit areas and one labelled button per destination.

## Props

| Prop      | Type                              | Default  | Meaning                               |
| --------- | --------------------------------- | -------- | ------------------------------------- |
| `title`   | `string`                          | required | Accessible label of the illustration. |
| `options` | `{ id: string; label: string }[]` | required | Destinations to show.                 |
| `active`  | `string`                          | required | Id of the highlighted destination.    |
| `onpick`  | `(id: string) => void`            | required | Called when a destination is picked.  |

## States

| State        | Look                                                        |
| ------------ | ----------------------------------------------------------- |
| Moving       | One packet loops from source to the picked destination.     |
| Paused       | The packet stays still. Starts paused under reduced motion. |
| Picked block | Raised with a red top; its label is filled with ink.        |

## Accessibility

- Destination buttons have `aria-pressed` and work by keyboard.
- The motion button changes its text between "Pause motion" and "Play motion".

## Tests

`src/features/topics/TopicsPage.test.ts`, `tests/e2e/a11y.spec.ts`.
