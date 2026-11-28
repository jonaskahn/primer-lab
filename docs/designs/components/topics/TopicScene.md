# TopicScene

Source: `src/features/topics/components/TopicScene.svelte`

## Purpose

The Threlte scene of the topic illustration: a request travels from a source through a router to a chosen destination.

Used by: [TopicIllustration](TopicIllustration.md), through a dynamic import.  
Uses: [Block](../shared-three/Block.md), [Packet](../shared-three/Packet.md), [Wire](../shared-three/Wire.md).

## Anatomy

Four wires, five blocks and one packet. A frame task adds elapsed time while motion is on.

## Props

| Prop     | Type      | Default  | Meaning                      |
| -------- | --------- | -------- | ---------------------------- |
| `active` | `string`  | required | Id of the destination block. |
| `moving` | `boolean` | required | Whether the frame task runs. |

## States

Moving or paused.

## Accessibility

Drawn inside the canvas. See `TopicIllustration`.

## Tests

`src/features/topics/TopicsPage.test.ts`.
