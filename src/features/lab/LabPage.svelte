<!--
@component
The Pastebin exercise: add parts until the design holds 100 times the average traffic.
-->
<script lang="ts">
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Split from '$shared/layout/Split.svelte';
  import ArchitectureBoard from './components/ArchitectureBoard.svelte';
  import InterviewSteps from './components/InterviewSteps.svelte';
  import PartsPanel from './components/PartsPanel.svelte';
  import { evaluate, START_PARTS, suggestPart, type PartId, type Parts } from './model/capacity';

  const START_MULTIPLIER = 100;
  const SCALE_STEP = 3;

  let multiplier = $state(START_MULTIPLIER);
  let parts = $state<Parts>({ ...START_PARTS });
  let lastChanged = $state<PartId | null>(null);
  let step = $state(SCALE_STEP);

  const evaluation = $derived(evaluate(multiplier, parts));

  function toggle(part: PartId) {
    parts = { ...parts, [part]: !parts[part] };
    lastChanged = part;
  }

  function reset() {
    parts = { ...START_PARTS };
    lastChanged = null;
    multiplier = START_MULTIPLIER;
  }
</script>

<div class="wrap page">
  <PageIntro
    title="Pastebin system design exercise"
    lead="Average traffic is 40 reads and 4 writes a second. Keep every part within its limit at 100 times that."
  />

  <Split>
    {#snippet major()}
      <ArchitectureBoard
        {multiplier}
        {parts}
        {evaluation}
        onmultiplier={(value) => (multiplier = value)}
      />
    {/snippet}
    {#snippet minor()}
      <Panel label="Design controls">
        <PanelSection title="Parts of the system">
          <PartsPanel
            {parts}
            suggestion={suggestPart(evaluation, parts)}
            {lastChanged}
            ontoggle={toggle}
            onreset={reset}
          />
        </PanelSection>
        <PanelSection title="Interview steps" grow>
          <InterviewSteps {step} onstep={(value) => (step = value)} />
        </PanelSection>
      </Panel>
    {/snippet}
  </Split>
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    padding: var(--space-7) 0 var(--space-8);
  }
</style>
