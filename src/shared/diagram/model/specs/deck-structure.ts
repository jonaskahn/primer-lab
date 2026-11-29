/** A deck deals cards that form hands and receive a game-specific score. */
import type { DiagramSpec } from '../diagram';

export const deckStructure: DiagramSpec = {
  id: 'deck-structure',
  title: 'Cards through a deck',
  description: 'A deck deals cards into a hand, where a game-specific rule calculates the score.',
  width: 880,
  height: 300,
  on: ['ood:deck_of_cards'],
  nodes: [
    { id: 'deck', label: 'Deck', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'card',
      label: 'Card',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'hand', label: 'Hand', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'deck', to: 'card', label: 'Deal', labelDx: -40, labelDy: -28 },
    { from: 'card', to: 'hand', label: 'Add', labelDx: -40, labelDy: -28 },
  ],
};
