<!--
@component
Combined availability of two services in sequence and in parallel.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import {
    AVAILABILITY_OPTIONS,
    formatDuration,
    formatPercent,
    inParallel,
    inSequence,
    yearlyDowntimeSeconds,
  } from '../model/availability';

  let first = $state(0.999);
  let second = $state(0.999);

  const results = $derived([
    { title: 'In sequence', value: inSequence(first, second) },
    { title: 'In parallel', value: inParallel(first, second) },
  ]);
</script>

<Panel label="Uptime calculator">
  <PanelSection title="Uptime of two services">
    <span>First service</span>
    <SegmentedControl
      label="Uptime of the first service"
      options={AVAILABILITY_OPTIONS}
      value={first}
      onchange={(value) => (first = value)}
    />
    <span>Second service</span>
    <SegmentedControl
      label="Uptime of the second service"
      options={AVAILABILITY_OPTIONS}
      value={second}
      onchange={(value) => (second = value)}
    />
  </PanelSection>
  {#each results as result (result.title)}
    <PanelSection title={result.title} grow>
      <div aria-live="polite">
        <p class="total">{formatPercent(result.value)}</p>
        <p>Down for {formatDuration(yearlyDowntimeSeconds(result.value))} a year</p>
      </div>
    </PanelSection>
  {/each}
</Panel>

<style>
  .total {
    font-size: 38px;
    line-height: 1.2;
  }
</style>
