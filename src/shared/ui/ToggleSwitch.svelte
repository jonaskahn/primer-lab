<!--
@component
A full width on and off row. The whole row is the control.
-->
<script lang="ts">
  interface Props {
    label: string;
    checked: boolean;
    onchange: (checked: boolean) => void;
  }

  let { label, checked, onchange }: Props = $props();
</script>

<button type="button" role="switch" aria-checked={checked} onclick={() => onchange(!checked)}>
  <span>{label}</span>
  <span class="track" aria-hidden="true"></span>
</button>

<style>
  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    width: 100%;
    min-height: 48px;
    padding: 0;
    border: 0;
    border-bottom: 1px solid var(--color-line);
    background: transparent;
    color: var(--color-ink);
    font: 400 16px var(--font-sans);
    text-align: left;
    cursor: pointer;
  }

  .track {
    position: relative;
    flex: 0 0 44px;
    height: 24px;
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-m);
  }

  .track::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 16px;
    height: 16px;
    border-radius: var(--radius-s);
    background: var(--color-muted);
    transition: transform 0.18s;
  }

  button[aria-checked='true'] .track {
    border-color: var(--color-ink);
    background: var(--color-ink);
  }

  button[aria-checked='true'] .track::after {
    background: var(--color-ground);
    transform: translateX(20px);
  }
</style>
