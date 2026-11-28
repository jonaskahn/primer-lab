<!--
@component
One card with its question or answer. Ratings appear after the answer is shown. When no card
is due it says when the next one returns.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import Button from '$shared/ui/Button.svelte';
  import type { Card } from '../model/cards';
  import { formatWait, RATINGS, type Rating } from '../model/schedule';

  interface Props {
    card: Card | null;
    position: number;
    total: number;
    flipped: boolean;
    wait: number;
    onflip: () => void;
    onrate: (rating: Rating) => void;
    onreset: () => void;
  }

  let { card, position, total, flipped, wait, onflip, onrate, onreset }: Props = $props();
</script>

<Panel label="Flashcard">
  {#snippet toolbar()}
    <h2>{card ? `Card ${position} of ${total}` : 'All cards are scheduled'}</h2>
    {#if card}<span class="side">{flipped ? 'Answer' : 'Question'}</span>{/if}
  {/snippet}

  <div class="body" aria-live="polite">
    <p>
      {#if card}
        {flipped ? card.answer : card.question}
      {:else}
        The next card returns in {formatWait(wait)}.
      {/if}
    </p>
  </div>

  {#snippet footer()}
    <div class="actions">
      {#if card}
        <Button variant="primary" onclick={onflip}>
          {flipped ? 'See question' : 'See answer'}
        </Button>
        {#if flipped}
          {#each RATINGS as rating (rating.value)}
            <Button onclick={() => onrate(rating.value)}>{rating.label}</Button>
          {/each}
        {/if}
      {:else}
        <Button variant="primary" onclick={onreset}>Start the deck again</Button>
      {/if}
    </div>
  {/snippet}
</Panel>

<style>
  .side {
    color: var(--color-muted);
    font-size: 14px;
  }

  .body {
    display: flex;
    flex-grow: 1;
    align-items: center;
    min-height: 280px;
    padding: var(--space-7) var(--space-6);
  }

  p {
    max-width: 28ch;
    font-size: clamp(24px, 3vw, 32px);
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
</style>
