# Flashcard

Source: `src/features/review/components/Flashcard.svelte`

## Purpose

One card with its question or answer. Ratings appear after the answer is shown. When no card is due it says when the next one returns.

Used by: [ReviewPage](../../pages/ReviewPage.md).  
Uses: [Panel](../shared-layout/Panel.md), [Button](../shared-ui/Button.md).

## Anatomy

- Top bar: "Card 1 of 5" and the word "Question" or "Answer".
- Body: the text at 24 to 32 px, 28 characters a line, at least 280 px high.
- Bottom bar: the main button, then the three rating buttons.

## Props

| Prop       | Type                       | Default  | Meaning                                        |
| ---------- | -------------------------- | -------- | ---------------------------------------------- |
| `card`     | `Card \| null`             | required | The card to show, or null when nothing is due. |
| `position` | `number`                   | required | Place of the card in the deck.                 |
| `total`    | `number`                   | required | Cards in the deck.                             |
| `flipped`  | `boolean`                  | required | Whether the answer is shown.                   |
| `wait`     | `number`                   | required | Milliseconds until the next card is due.       |
| `onflip`   | `() => void`               | required | Switches question and answer.                  |
| `onrate`   | `(rating: Rating) => void` | required | Schedules the card.                            |
| `onreset`  | `() => void`               | required | Makes every card due again.                    |

## States

| State       | Content                        | Actions                                                  |
| ----------- | ------------------------------ | -------------------------------------------------------- |
| Question    | The question.                  | "See answer"                                             |
| Answer      | The answer.                    | "See question" and "Repeat in 1 minute / 1 day / 4 days" |
| Nothing due | "The next card returns in ..." | "Start the deck again"                                   |

## Accessibility

- The body is a polite live region.
- Which side is showing is written in words.

## Tests

`src/features/review/ReviewPage.test.ts`.
