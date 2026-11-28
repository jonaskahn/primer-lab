import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { CARDS } from './model/cards';
import ReviewPage from './ReviewPage.svelte';
import { Deck } from './state/deck.svelte';

describe('ReviewPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows the answer, then schedules the card and moves on', async () => {
    render(ReviewPage);
    expect(screen.queryByRole('button', { name: 'Repeat in 1 day' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'See answer' }));
    await userEvent.click(screen.getByRole('button', { name: 'Repeat in 1 day' }));
    expect(screen.getByRole('heading', { name: `Card 2 of ${CARDS.length}` })).toBeInTheDocument();
  });

  it('says when the next card returns and can start again', async () => {
    render(ReviewPage);
    const rounds = CARDS.length;
    for (let round = 0; round < rounds; round += 1) {
      await userEvent.click(screen.getByRole('button', { name: 'See answer' }));
      await userEvent.click(screen.getByRole('button', { name: 'Repeat in 4 days' }));
    }
    expect(screen.getByText(/The next card returns in 4 days/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Start the deck again' }));
    expect(screen.getByRole('heading', { name: `Card 1 of ${CARDS.length}` })).toBeInTheDocument();
  });

  it('recalculates uptime', async () => {
    render(ReviewPage);
    expect(screen.getByText('99.8001%')).toBeInTheDocument();
    const [first] = screen.getAllByRole('button', { name: '99%' });
    await userEvent.click(first as HTMLElement);
    expect(screen.getByText('98.901%')).toBeInTheDocument();
  });

  it('switches latency numbers to human time', async () => {
    render(ReviewPage);
    await userEvent.click(screen.getByRole('button', { name: 'See human time' }));
    expect(screen.getByText('9.5 years')).toBeInTheDocument();
  });
});

describe('Deck', () => {
  beforeEach(() => localStorage.clear());

  it('keeps its schedule between visits and brings cards back when due', () => {
    let now = 0;
    const clock = () => now;
    const deck = new Deck(clock);
    deck.rate('minute');
    expect(new Deck(clock).card?.id).toBe(CARDS[1]?.id);

    for (let card = 1; card < CARDS.length; card += 1) deck.rate('day');
    expect(deck.card).toBeNull();
    expect(deck.position).toBe(0);
    deck.rate('day');

    now = 60_000;
    deck.refresh();
    expect(deck.card?.id).toBe(CARDS[0]?.id);
  });
});
