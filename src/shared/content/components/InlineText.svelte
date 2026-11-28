<!--
@component
Renders one generated inline node. External links open in a new tab; local hash links stay in the app.
-->
<script lang="ts">
  import type { Inline } from '../model/nodes';
  import { findDiagram } from '../model/diagrams';
  import FlowDiagram from './FlowDiagram.svelte';

  interface Props {
    parts: Inline[];
  }

  let { parts }: Props = $props();
</script>

{#each parts as part, partIndex (partIndex)}
  {#if part.type === 'text'}{part.text}{:else if part.type === 'strong'}<strong>
      {part.text}
    </strong>{:else if part.type === 'emphasis'}<em>
      {part.text}
    </em>{:else if part.type === 'code'}<code>{part.text}</code>{:else if part.type === 'link'}<a
      href={part.href}
      target={part.href.startsWith('#') ? undefined : '_blank'}
      rel={part.href.startsWith('#') ? undefined : 'noopener noreferrer'}
    >
      {part.text}
    </a>{:else if part.type === 'image'}
    {@const diagram = findDiagram(part.src)}
    {#if diagram}
      <FlowDiagram spec={diagram} />
    {:else}
      <img src={part.src} alt={part.alt} loading="lazy" />
    {/if}
  {/if}
{/each}

<style>
  img {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 0 var(--space-5);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-card);
  }
</style>
