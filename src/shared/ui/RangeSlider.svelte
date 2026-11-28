<!--
@component
A labelled native range input with a readable value next to it.
-->
<script lang="ts">
  interface Props {
    label: string;
    min: number;
    max: number;
    value: number;
    valueText: string;
    onchange: (value: number) => void;
  }

  let { label, min, max, value, valueText, onchange }: Props = $props();
</script>

<label>
  <span>{label}</span>
  <input
    type="range"
    {min}
    {max}
    {value}
    aria-valuetext={valueText}
    oninput={(event) => onchange(Number(event.currentTarget.value))}
  />
  <span class="value">{valueText}</span>
</label>

<style>
  label {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    min-height: 44px;
    font-weight: 500;
  }

  input {
    width: 140px;
    height: 44px;
    accent-color: var(--color-action);
  }

  .value {
    min-width: 80px;
  }
</style>
