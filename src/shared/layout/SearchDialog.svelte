<!--
@component
Searches every generated section and links to the matching page. Escape closes it.
-->
<script lang="ts">
  import index from '$shared/content/data/search-index.json';

  interface Result {
    title: string;
    kind: string;
    href: string;
    text: string;
  }

  interface Props {
    open: boolean;
    onclose: () => void;
  }

  let { open, onclose }: Props = $props();

  let query = $state('');
  let input: HTMLInputElement | undefined = $state();

  const results = $derived.by(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [] as Result[];
    return (index as Result[])
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.text}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 12);
  });

  $effect(() => {
    if (open) input?.focus();
  });

  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') onclose();
  }
</script>

<svelte:window {onkeydown} />

{#if open}
  <div class="backdrop" role="presentation" onclick={onclose}></div>
  <div class="dialog" role="dialog" aria-modal="true" aria-label="Search the course">
    <div class="field">
      <input
        bind:this={input}
        bind:value={query}
        type="search"
        placeholder="Search topics, questions and code"
        aria-label="Search the course"
      />
      <button type="button" onclick={onclose}>Close</button>
    </div>
    {#if query.trim()}
      <p class="count" aria-live="polite">
        {results.length === 0
          ? 'No matches'
          : `${results.length} match${results.length === 1 ? '' : 'es'}`}
      </p>
      <ul>
        {#each results as result (result.href)}
          <li>
            <a href={result.href} onclick={onclose}>
              <span class="kind">{result.kind}</span>
              <span>{result.title}</span>
            </a>
          </li>
        {/each}
      </ul>
    {:else}
      <p class="hint">
        Search the full text of the primer, all eight solutions and the code examples.
      </p>
    {/if}
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 8;
    background: rgba(0, 0, 0, 0.35);
  }

  .dialog {
    position: fixed;
    top: var(--space-8);
    left: 50%;
    z-index: 9;
    width: min(640px, calc(100vw - 32px));
    max-height: 70vh;
    overflow-y: auto;
    padding: var(--space-4);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-l);
    background: var(--color-card);
    transform: translateX(-50%);
  }

  .field {
    display: flex;
    gap: var(--space-2);
  }

  input {
    flex: 1;
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: var(--color-ground);
    color: var(--color-ink);
    font: 400 16px var(--font-sans);
  }

  button {
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .count,
  .hint {
    margin: var(--space-3) 0;
    color: var(--color-muted);
    font-size: 14px;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: flex;
    gap: var(--space-3);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-s);
    color: var(--color-ink);
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    background: var(--color-hover);
  }

  .kind {
    min-width: 110px;
    color: var(--color-muted);
    font-size: 14px;
  }
</style>
