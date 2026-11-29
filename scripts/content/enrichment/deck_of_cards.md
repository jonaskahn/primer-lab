## Key points

- A generic deck has 52 cards: four suits and ranks from two through ace.
- A card tracks its suit, value and availability.
- A deck deals cards in order and marks each dealt card unavailable.
- Game-specific cards and hands add rules such as blackjack scoring.

## What it is

This is an object model for a generic deck of cards, extended to blackjack. The four suits are hearts, diamonds, clubs and spades. The source assumes a standard 52-card deck and valid inputs.

## How it works

`Deck` holds the cards and a deal index. `deal_card` marks the next card unavailable and advances the index; an empty deck returns `None`. A `Hand` adds cards and scores them. `BlackJackCard` gives aces a value of one and face cards a value of ten. `BlackJackHand` considers possible ace scores, preferring the highest total at or below 21, then the lowest total above 21. Shuffling and possible-score generation are left as exercises.

## The picture

The class diagram shows a deck holding cards, dealing a hand and asking a game rule for the score.

## Why it exists

Separating cards, decks and hands keeps shared operations apart from a game's rules. A generic hand can sum card values, while a blackjack hand changes the scoring policy. Availability tracks dealt cards. The trade-off is that special rules need game-specific subclasses instead of living in the generic deck.

## When to use it

Use this shape when several games share a physical deck but differ in card values or hand scoring. Keep dealing in the deck and put game rules in the relevant card and hand types.

## A real example

In blackjack, an ace can count as one or eleven, so a hand may have several possible totals. Face cards count as ten. The hand chooses its best total without going over 21, or its lowest busting total when no score stays under the limit.

## Read more

- The System Design Primer, Object-oriented design: deck of cards
