# TopicColumns

Source: `src/features/map/components/TopicColumns.svelte`

## Purpose

Every course topic in four open columns.

Used by: [MapPage](../../pages/MapPage.md).  
Uses: [LinkRows](../shared-ui/LinkRows.md).

## Anatomy

Section title "Topics in the course" over four groups: Foundations, Edge, Core, Network and safety. Columns fit as many as possible at 240 px or more. No cards.

## Props

None.

## States

All topics open the primer, except "Load balancer", which opens the lesson.

## Accessibility

A section named by its `h2`; each group has an `h3`.

## Tests

`src/features/map/model/map.test.ts` checks there are 15 topics.
