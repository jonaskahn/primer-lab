<!--
@component
The app button. Renders a link when `href` is given. Use at most one `primary` button per view.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    variant?: 'primary' | 'secondary';
    href?: string;
    pressed?: boolean;
    onclick?: () => void;
    children: Snippet;
  }

  let { variant = 'secondary', href, pressed, onclick, children }: Props = $props();
</script>

{#if href}
  <a class="button {variant}" {href} {onclick}>{@render children()}</a>
{:else}
  <button type="button" class="button {variant}" aria-pressed={pressed} {onclick}>
    {@render children()}
  </button>
{/if}

<style>
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 var(--space-5);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 16px var(--font-sans);
    text-decoration: none;
    cursor: pointer;
    transition:
      transform 0.15s var(--ease-press),
      background-color 0.15s;
  }

  .primary {
    border-color: var(--color-action);
    background: var(--color-action);
    color: var(--color-on-action);
  }

  .button[aria-pressed='true'] {
    border-color: var(--color-ink);
    background: var(--color-ink);
    color: var(--color-ground);
  }

  .button:active {
    transform: translateY(1px) scale(0.985);
  }

  @media (hover: hover) and (pointer: fine) {
    .secondary:not([aria-pressed='true']):hover {
      background: var(--color-hover);
    }

    .button:hover {
      transform: translateY(-1px);
    }

    .primary:hover {
      background: color-mix(in srgb, var(--color-action) 86%, var(--color-ink));
    }
  }
</style>
