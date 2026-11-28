# QuestionList

Source: `src/features/map/components/QuestionList.svelte`

## Purpose

The solved interview questions. Pastebin opens the lab; the others open the primer.

Used by: [MapPage](../../pages/MapPage.md).  
Uses: [LinkRows](../shared-ui/LinkRows.md).

## Anatomy

Section title "Interview questions with solutions" over four link columns of two.

## Props

None.

## States

All questions open the primer, except "Pastebin or Bit.ly", which opens the lab.

## Accessibility

A section named by its `h2`.

## Tests

`src/features/map/model/map.test.ts` checks there are 8 questions.
