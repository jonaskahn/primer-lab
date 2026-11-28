# RoutingQuiz

Source: `src/features/lesson/components/RoutingQuiz.svelte`

## Purpose

One question that checks the difference between layer 4 and layer 7 routing.

Used by: [LessonPage](../../pages/LessonPage.md).  
Uses: [Button](../shared-ui/Button.md).

## Anatomy

Question, two answer buttons (Layer 4, Layer 7) and one feedback line.

## Props

None.

## States

| State     | Feedback            |
| --------- | ------------------- |
| No answer | "Choose one layer." |
| Layer 4   | "Try again..."      |
| Layer 7   | "Correct..."        |

The answer is not saved.

## Accessibility

- The chosen button has `aria-pressed`.
- Feedback is a polite live region and uses words, not colour.

## Tests

`src/features/lesson/LessonPage.test.ts`: checks the answer.
