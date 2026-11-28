<!--
@component
One block of a side panel, separated from its neighbours by a hairline.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title?: string;
    grow?: boolean;
    children: Snippet;
  }

  let { title, grow = false, children }: Props = $props();
</script>

<div class="section" class:grow>
  {#if title}<h2>{title}</h2>{/if}
  {@render children()}
</div>

<style>
  .section {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-5) var(--space-6);
    border-bottom: 1px solid var(--color-line);
  }

  .section:last-child {
    border-bottom: 0;
  }

  .grow {
    flex-grow: 1;
  }
</style>
