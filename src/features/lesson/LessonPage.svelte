<!--
@component
The load balancer lesson: a live simulator beside server load, notes and a check question.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Split from '$shared/layout/Split.svelte';
  import LessonNotes from './components/LessonNotes.svelte';
  import RoutingQuiz from './components/RoutingQuiz.svelte';
  import ServerLoadList from './components/ServerLoadList.svelte';
  import SimulatorPanel from './components/SimulatorPanel.svelte';
  import { QUIZ } from './model/content';
  import { SimulatorController } from './state/simulator.svelte';

  const controller = new SimulatorController();

  onMount(() => controller.start());
</script>

<div class="wrap page">
  <PageIntro
    title="Load balancer lesson"
    lead="Server C takes three times longer than A and B. Compare how each algorithm copes."
  />

  <Split>
    {#snippet major()}
      <SimulatorPanel {controller} />
    {/snippet}
    {#snippet minor()}
      <Panel label="Lesson notes">
        <PanelSection title="Server load">
          <ServerLoadList servers={controller.snapshot.servers} />
        </PanelSection>
        <PanelSection grow>
          <LessonNotes />
        </PanelSection>
        <PanelSection title={QUIZ.title}>
          <RoutingQuiz />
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
