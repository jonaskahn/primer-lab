<!--
@component
One topbar menu. Opens on click, closes on Escape or outside click, and keeps focus on the trigger.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    current: boolean;
    children: Snippet;
  }

  let { label, current, children }: Props = $props();

  let open = $state(false);
  let root: HTMLDivElement | undefined = $state();

  function toggle() {
    open = !open;
  }

  function close() {
    open = false;
  }

  function onwindowclick(event: MouseEvent) {
    if (open && root && !root.contains(event.target as Node)) close();
  }

  function onwindowkeydown(event: KeyboardEvent) {
    if (open && event.key === 'Escape') {
      close();
      root?.querySelector('button')?.focus();
    }
  }
</script>

<svelte:window onclick={onwindowclick} onkeydown={onwindowkeydown} />

<div class="menu" bind:this={root}>
  <button
    type="button"
    class="trigger"
    class:active={current}
    aria-expanded={open}
    aria-haspopup="true"
    onclick={toggle}
  >
    {label}
    <span class="chevron" class:up={open} aria-hidden="true"></span>
  </button>
  {#if open}
    <div class="panel" role="group" aria-label={label}>
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .menu {
    position: relative;
  }

  .trigger {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 0;
    border-bottom: 2px solid transparent;
    border-radius: 0;
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .trigger:hover,
  .trigger.active {
    border-bottom-color: var(--color-line-strong);
  }

  .trigger.active {
    border-bottom-color: var(--color-ink);
  }

  .chevron {
    width: 6px;
    height: 6px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: translateY(-2px) rotate(45deg);
  }

  .chevron.up {
    transform: translateY(1px) rotate(225deg);
  }

  .panel {
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 5;
    display: flex;
    flex-direction: column;
    min-width: 240px;
    padding: var(--space-2);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-m);
    background: var(--color-card);
  }

  .panel :global(a) {
    display: block;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-s);
    color: var(--color-ink);
    font-size: 15px;
    text-decoration: none;
  }

  .panel :global(a:hover),
  .panel :global(a[aria-current='page']) {
    background: var(--color-hover);
  }
</style>
