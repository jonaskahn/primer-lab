<!--
@component
The one page grid: twelve columns split eight and four, stacked below 1024 pixels.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    align?: 'stretch' | 'end';
    major: Snippet;
    minor: Snippet;
  }

  let { align = 'stretch', major, minor }: Props = $props();
</script>

<div class="split" style:align-items={align}>
  <div class="major">{@render major()}</div>
  <div class="minor">{@render minor()}</div>
</div>

<style>
  .split {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--space-5);
  }

  .major,
  .minor {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .major {
    grid-column: span 8;
  }

  .minor {
    grid-column: span 4;
  }

  @media (max-width: 1023px) {
    .major,
    .minor {
      grid-column: 1 / -1;
    }
  }
</style>
