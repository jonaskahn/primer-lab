<!--
@component
Study advice that depends on how much time is left before the interview.
-->
<script lang="ts">
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import { TIMELINES, type TimelineId } from '../model/catalogue';

  interface Props {
    value: TimelineId;
    onchange: (value: TimelineId) => void;
  }

  let { value, onchange }: Props = $props();

  const advice = $derived(TIMELINES.find((timeline) => timeline.value === value)?.advice);
</script>

<h3>Time before the interview</h3>
<SegmentedControl label="Time before the interview" options={TIMELINES} {value} {onchange} />
<p>{advice}</p>
