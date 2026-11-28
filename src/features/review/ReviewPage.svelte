<!--
@component
Revision tools: flashcards with a saved schedule, an uptime calculator and latency numbers.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Split from '$shared/layout/Split.svelte';
  import Flashcard from './components/Flashcard.svelte';
  import LatencyLadder from './components/LatencyLadder.svelte';
  import UptimeCalculator from './components/UptimeCalculator.svelte';
  import { Deck } from './state/deck.svelte';

  const deck = new Deck();

  onMount(() => {
    const timer = setInterval(() => deck.refresh(), 1000);
    return () => clearInterval(timer);
  });
</script>

<div class="wrap page">
  <div class="top">
    <PageIntro
      title="System design flashcards"
      lead="Answer five cards, test two services for uptime and compare nine delays."
    />
    <Split>
      {#snippet major()}
        <Flashcard
          card={deck.card}
          position={deck.position}
          total={deck.total}
          flipped={deck.flipped}
          wait={deck.wait}
          onflip={() => deck.flip()}
          onrate={(rating) => deck.rate(rating)}
          onreset={() => deck.reset()}
        />
      {/snippet}
      {#snippet minor()}
        <UptimeCalculator />
      {/snippet}
    </Split>
  </div>
  <LatencyLadder />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
    padding: var(--space-7) 0 var(--space-8);
  }

  .top {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }
</style>
