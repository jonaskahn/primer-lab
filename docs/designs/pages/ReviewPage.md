# ReviewPage

Source: `src/features/review/ReviewPage.svelte`

Route: `#/review` · Tab title: "Review | Primer Lab" · Mockup: [Review](../mockups/Review.dc.html)

## Purpose

Revise before an interview: recall five key ideas with spaced repetition, work out combined uptime and get a feel for latency numbers.

## Layout

```text
│ h1 "System design flashcards"          lead            │
│ ┌ Flashcard (8) ────────────────────┐ ┌ Uptime (4) ──┐ │
│ │ Card 1 of 5               Question│ │ two services │ │
│ │ large question text               │ │ In sequence  │ │
│ │ [See answer]                      │ │ In parallel  │ │
│ └───────────────────────────────────┘ └──────────────┘ │
│ Latency numbers on a log scale            [See human time]
│ nine rows: name · bar · time                           │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [Flashcard](../components/review/Flashcard.md), [UptimeCalculator](../components/review/UptimeCalculator.md), [LatencyLadder](../components/shared-ui/LatencyLadder.md).

## Props

None.

## States

| State          | Kept after leaving                                        |
| -------------- | --------------------------------------------------------- |
| Card schedule  | Yes, in `localStorage` under `primer-lab:review-schedule` |
| Shown side     | No                                                        |
| Uptime choices | No                                                        |
| Time scale     | No                                                        |

The page re-reads the clock every second, so a card returns while the page stays open. If storage is blocked or holds bad data, the deck starts fresh and still works.

Main flow: see the answer, choose when to repeat, continue until no card is due.

## Accessibility

- The card text and the uptime results are announced.
- Latency values are text; bars are decoration.

## Tests

`src/features/review/ReviewPage.test.ts`, `src/features/review/model/review.test.ts`.
