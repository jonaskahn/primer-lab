<!--
@component
Nine latency numbers on a logarithmic scale, in real time or stretched to human time.
-->
<script lang="ts">
  import Button from '$shared/ui/Button.svelte';
  import Meter from '$shared/ui/Meter.svelte';
  import { barLength, formatHuman, formatReal, LATENCIES } from '../model/latency';

  let human = $state(false);
  const format = $derived(human ? formatHuman : formatReal);
</script>

<section aria-labelledby="latency-title">
  <div class="heading">
    <h2 id="latency-title" class="section-title">Latency numbers on a log scale</h2>
    <Button onclick={() => (human = !human)}>{human ? 'See real time' : 'See human time'}</Button>
  </div>
  <p>
    {human
      ? 'Times are stretched so that one L1 cache reference lasts one second.'
      : 'Bars use a log scale, so a little more length means a much longer wait.'}
  </p>
  <ol>
    {#each LATENCIES as row (row.name)}
      <li>
        <span>{row.name}</span>
        <div class="bar"><Meter value={barLength(row.nanoseconds)} /></div>
        <span class="value">{format(row.nanoseconds)}</span>
      </li>
    {/each}
  </ol>
</section>

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }

  ol {
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--color-line);
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) 112px;
    align-items: center;
    gap: var(--space-5);
    min-height: 48px;
    border-bottom: 1px solid var(--color-line);
  }

  .value {
    font-weight: 500;
    text-align: right;
  }

  @media (max-width: 639px) {
    li {
      grid-template-columns: minmax(0, 1fr) 96px;
      gap: var(--space-1) var(--space-3);
      padding: var(--space-2) 0;
    }

    .bar {
      grid-row: 2;
      grid-column: 1 / -1;
    }
  }
</style>
