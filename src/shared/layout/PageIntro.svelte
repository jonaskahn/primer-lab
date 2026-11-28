<!--
@component
The page heading and its one line lead, with optional actions. The `hero` size is for the map.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Split from './Split.svelte';

  interface Props {
    title: string;
    lead: string;
    size?: 'page' | 'hero';
    actions?: Snippet;
  }

  let { title, lead, size = 'page', actions }: Props = $props();
</script>

<Split align="end">
  {#snippet major()}
    <h1 class="enter" class:hero={size === 'hero'}>{title}</h1>
  {/snippet}
  {#snippet minor()}
    <div class="aside enter enter-late">
      <p>{lead}</p>
      {#if actions}<div class="actions">{@render actions()}</div>{/if}
    </div>
  {/snippet}
</Split>

<style>
  .hero {
    max-width: 22ch;
    font-size: clamp(38px, 5vw, 64px);
    line-height: 1.05;
    letter-spacing: -0.035em;
  }

  .aside {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    font-size: 18px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
</style>
