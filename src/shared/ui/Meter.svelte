<!--
@component
A thin horizontal bar for a value between 0 and 1. Decorative when the same value is already
written next to it, which is the case everywhere in this app.
-->
<script lang="ts">
  interface Props {
    value: number;
  }

  let { value }: Props = $props();

  const width = $derived(`${Math.min(Math.max(value, 0), 1) * 100}%`);
</script>

<div class="meter" aria-hidden="true">
  <div class="fill" style:width></div>
</div>

<style>
  .meter {
    height: 8px;
    overflow: hidden;
    border-radius: var(--radius-s);
    background: var(--color-stage);
  }

  .fill {
    height: 100%;
    border-radius: var(--radius-s);
    background: var(--color-ink);
  }
</style>
