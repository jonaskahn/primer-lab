<!--
@component
Reads one step of an interview solution, one class of an object design or one reference section.
-->
<script lang="ts">
  import questions from '$shared/content/data/questions.json';
  import objects from '$shared/content/data/ood.json';
  import references from '$shared/content/data/appendix.json';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import FlowDiagram from '$shared/content/components/FlowDiagram.svelte';
  import EditorialDiagram from '$shared/diagram/EditorialDiagram.svelte';
  import TopologyFigure from '$shared/three/TopologyFigure.svelte';
  import LatencyLadder from '$shared/ui/LatencyLadder.svelte';
  import { DIAGRAMS as FLOW } from '$shared/content/model/diagrams';
  import { TOPOLOGIES } from '$shared/three/topology';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { router } from '$shared/router/router.svelte';
  import { subPath } from '$shared/router/route';
  import PathNav from './components/PathNav.svelte';
  import { itemScreens } from './model/screens';
  import { LESSONS, findLesson } from '$shared/content/path/content';
  import { findDiagram } from '$shared/diagram/model/diagram';
  import { visualFor } from '$shared/diagram/model/registry';
  import { DIAGRAMS as ORIGINAL } from '$shared/diagram/diagram';
  import { nextLesson, previousLesson } from '$shared/state/progress';

  const parts = $derived(subPath(router.currentHash));
  const kind = $derived(router.current);
  const id = $derived(parts[0] ?? '');
  const lesson = $derived(LESSONS.find((item) => item.id === id));
  const previous = $derived(previousLesson(LESSONS, id));
  const next = $derived(nextLesson(LESSONS, id));
  const question = $derived(
    kind === 'practice' ? questions.find((item) => item.name === id) : null,
  );
  const object = $derived(kind === 'object' ? objects.find((item) => item.id === id) : null);
  const reference = $derived(
    kind === 'reference' ? references.find((item) => item.id === id) : null,
  );

  const questionSteps = $derived(question?.sections ?? []);
  const referenceSection = $derived(reference);

  const objectClasses = $derived(object ? splitCode(object.code) : []);
  const pathLesson = $derived(findLesson(id));
  const screens = $derived(itemScreens(pathLesson, questionSteps, objectClasses));
  const active = $derived(screens.find((item) => item.id === parts[1]) ?? screens[0]);
  const visual = $derived(
    (active?.kind === 'facet' && active.id === 'visualize') || active?.kind === 'class'
      ? visualFor(`${kind}:${id}`)
      : undefined,
  );
  const editorial = $derived(
    visual?.kind === 'editorial'
      ? (findDiagram(visual.id) ?? ORIGINAL.find((spec) => spec.id === visual.id))
      : undefined,
  );
  const flow = $derived(
    visual?.kind === 'flow' ? FLOW.find((spec) => spec.id === visual.id) : undefined,
  );
  const topology = $derived(
    visual?.kind === 'topology' ? TOPOLOGIES.find((spec) => spec.id === visual.id) : undefined,
  );
  const showSharedLatency = $derived(visual?.kind === 'shared' && visual.id === 'latency-ladder');
  const referenceVisual = $derived(visualFor(`reference:${id}`));
  const referenceEditorial = $derived(
    referenceVisual?.kind === 'editorial' ? findDiagram(referenceVisual.id) : undefined,
  );
  const referenceLatency = $derived(referenceVisual?.kind === 'shared');

  function splitCode(code: string) {
    const lines = code.split('\n');
    const heads = lines
      .map((line, index) => ({ line, index }))
      .filter(({ line }) => /^class\s+\w+/.test(line));
    if (heads.length === 0) return [{ id: 'code', title: 'Source code', code }];
    return heads.map((head, index) => ({
      id: head.line.match(/class\s+(\w+)/)?.[1]?.toLowerCase() ?? `part-${index}`,
      title: head.line.trim().replace(/:$/, ''),
      code: lines.slice(head.index, heads[index + 1]?.index ?? lines.length).join('\n'),
    }));
  }
</script>

<div class="wrap page">
  {#if active}
    <PageIntro title={active.title} lead={lesson?.title ?? ''} />
    <Panel label={active.title}>
      <PanelSection grow>
        {#if active.kind === 'facet'}
          <ContentNodes nodes={active.nodes?.flatMap((block) => block.nodes) ?? []} />
          {#if editorial}<EditorialDiagram spec={editorial} />{/if}
          {#if flow}<FlowDiagram spec={flow} />{/if}
          {#if topology}<TopologyFigure spec={topology} />{/if}
          {#if showSharedLatency}<LatencyLadder />{/if}
        {:else if active.kind === 'step'}
          <ContentNodes
            nodes={(questionSteps.find((item) => item.id === active.id)?.nodes as never) ?? []}
          />
        {:else if active.code}
          {#if editorial}<EditorialDiagram spec={editorial} />{/if}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <pre tabindex="0" role="region" aria-label="Python source code"><code>{active.code}</code
            ></pre>
        {/if}
      </PanelSection>
    </Panel>
    <nav class="steps" aria-label={kind === 'practice' ? 'Solution steps' : 'Code sections'}>
      {#each screens as item (item.id)}
        <a
          href={`#/${kind}/${id}/${item.id}`}
          aria-current={item.id === active.id ? 'step' : undefined}
        >
          {item.title}
        </a>
      {/each}
    </nav>
  {:else if referenceSection}
    <PageIntro title={referenceSection.title} lead="Reference from the primer" />
    <Panel label={referenceSection.title}>
      <PanelSection grow>
        <ContentNodes nodes={referenceSection.nodes as never} />
        {#if referenceEditorial}<EditorialDiagram spec={referenceEditorial} />{/if}
        {#if referenceLatency}<LatencyLadder />{/if}
      </PanelSection>
    </Panel>
  {:else}
    <PageIntro title="Not found" lead="Choose a lesson from the learning path." />
    <Button href="#/path" variant="primary">Open learning path</Button>
  {/if}
  <PathNav {previous} {next} />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    padding: var(--space-7) 0 var(--space-8);
  }

  .steps {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .steps a {
    min-height: 44px;
    color: var(--color-ink);
  }

  .steps a[aria-current='step'] {
    font-weight: 500;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }

  pre {
    overflow-x: auto;
    padding: var(--space-4);
    border-radius: var(--radius-s);
    background: var(--color-stage);
    font-size: 13px;
  }
</style>
