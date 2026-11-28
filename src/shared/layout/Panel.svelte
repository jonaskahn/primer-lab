<!--
@component
The card surface, with optional toolbar and bottom bar. Panels are never nested.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    toolbar?: Snippet;
    footer?: Snippet;
    children: Snippet;
  }

  let { label, toolbar, footer, children }: Props = $props();
</script>

<section class="panel settle" aria-label={label}>
  {#if toolbar}<div class="bar toolbar">{@render toolbar()}</div>{/if}
  {@render children()}
  {#if footer}<div class="bar footer">{@render footer()}</div>{/if}
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-l);
    background: var(--color-card);
  }

  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-4) var(--space-5);
  }

  .toolbar {
    border-bottom: 1px solid var(--color-line);
  }

  .footer {
    border-top: 1px solid var(--color-line);
  }
</style>
