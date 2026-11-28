<!--
@component
The landing page: what the course is, the live request map, all topics and all questions.
-->
<script lang="ts">
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Split from '$shared/layout/Split.svelte';
  import { hrefFor } from '$shared/router/route';
  import Button from '$shared/ui/Button.svelte';
  import NodeDetails from './components/NodeDetails.svelte';
  import QuestionList from './components/QuestionList.svelte';
  import RequestMap from './components/RequestMap.svelte';
  import TimelinePicker from './components/TimelinePicker.svelte';
  import TopicColumns from './components/TopicColumns.svelte';
  import type { TimelineId } from './model/catalogue';
  import { MAP_NODES, type MapNodeId } from './model/nodes';

  let selected = $state<MapNodeId>('lb');
  let timeline = $state<TimelineId>('medium');
</script>

<div class="wrap page">
  <div class="top">
    <PageIntro
      size="hero"
      title="System design course for engineering interviews"
      lead="Learn 15 topics on a live map, then practise with 8 interview questions that come with solutions."
    >
      {#snippet actions()}
        <Button variant="primary" href={hrefFor('lesson')}>Start first lesson</Button>
        <Button href={hrefFor('lab')}>Try Pastebin exercise</Button>
      {/snippet}
    </PageIntro>

    <Split>
      {#snippet major()}
        <RequestMap {selected} onselect={(id) => (selected = id)} />
      {/snippet}
      {#snippet minor()}
        <Panel label="Selected block">
          <PanelSection grow>
            <NodeDetails node={MAP_NODES[selected]} />
          </PanelSection>
          <PanelSection>
            <TimelinePicker value={timeline} onchange={(value) => (timeline = value)} />
          </PanelSection>
        </Panel>
      {/snippet}
    </Split>
  </div>

  <TopicColumns />
  <QuestionList />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-9);
    padding: 72px 0 var(--space-9);
  }

  .top {
    display: flex;
    flex-direction: column;
    gap: var(--space-7);
  }
</style>
