# NodeDetails

Source: `src/features/map/components/NodeDetails.svelte`

## Purpose

What the selected block does, what it costs and where to read more.

Used by: [MapPage](../../pages/MapPage.md).

## Anatomy

Block title (28 px), summary, the heading "Cost of using it", the cost, and a link to the matching part of the primer.

## Props

| Prop   | Type      | Default  | Meaning                |
| ------ | --------- | -------- | ---------------------- |
| `node` | `MapNode` | required | The block to describe. |

## States

Changes with the selection.

## Accessibility

The container is a polite live region, so a new selection is announced.

## Tests

`src/features/map/MapPage.test.ts`.
