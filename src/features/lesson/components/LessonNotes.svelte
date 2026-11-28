<!--
@component
Three short sets of notes about load balancers, one visible at a time.
-->
<script lang="ts">
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import { NOTES, type NoteId } from '../model/content';

  interface Props {
    initial?: NoteId;
  }

  let { initial = 'purpose' }: Props = $props();

  // svelte-ignore state_referenced_locally
  let selected = $state<NoteId>(initial);
  const points = $derived(NOTES.find((note) => note.value === selected)?.points ?? []);
</script>

<SegmentedControl
  label="Notes"
  options={NOTES}
  value={selected}
  onchange={(value) => (selected = value)}
/>
<ul>
  {#each points as point (point)}
    <li>{point}</li>
  {/each}
</ul>

<style>
  ul {
    min-height: 176px;
    margin: 0;
    padding-left: var(--space-5);
  }

  li {
    margin-bottom: var(--space-2);
  }
</style>
