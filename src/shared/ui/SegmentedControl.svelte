<!--
@component
A small set of exclusive choices shown side by side. The selected choice is filled with ink.
-->
<script lang="ts" generics="Value extends string | number">
  interface Props {
    label: string;
    options: readonly { value: Value; label: string }[];
    value: Value;
    onchange: (value: Value) => void;
  }

  let { label, options, value, onchange }: Props = $props();
</script>

<div class="segmented" role="group" aria-label={label}>
  {#each options as option (option.value)}
    <button
      type="button"
      aria-pressed={option.value === value}
      onclick={() => onchange(option.value)}
    >
      {option.label}
    </button>
  {/each}
</div>

<style>
  .segmented {
    display: inline-flex;
    flex-wrap: wrap;
    align-self: flex-start;
    gap: var(--space-1);
    padding: var(--space-1);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-m);
  }

  button {
    min-height: 44px;
    padding: 0 14px;
    border: 0;
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  button:hover {
    background: var(--color-hover);
  }

  button[aria-pressed='true'] {
    background: var(--color-ink);
    color: var(--color-ground);
  }
</style>
