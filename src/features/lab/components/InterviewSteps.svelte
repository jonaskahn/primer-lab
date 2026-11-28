<!--
@component
The primer's four interview steps applied to Pastebin, one visible at a time.
-->
<script lang="ts">
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import { INTERVIEW_STEPS } from '../model/content';

  interface Props {
    step: number;
    onstep: (step: number) => void;
  }

  let { step, onstep }: Props = $props();

  const points = $derived(INTERVIEW_STEPS[step]?.points ?? []);
</script>

<SegmentedControl
  label="Interview steps"
  options={INTERVIEW_STEPS}
  value={step}
  onchange={onstep}
/>
<ul>
  {#each points as point (point)}
    <li>{point}</li>
  {/each}
</ul>

<style>
  ul {
    min-height: 140px;
    margin: 0;
    padding-left: var(--space-5);
  }

  li {
    margin-bottom: 6px;
  }
</style>
