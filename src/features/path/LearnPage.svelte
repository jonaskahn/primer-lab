<!--
@component
One lesson block at a time, with progress, a video note where relevant and Prev/Next across the path.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import EditorialDiagram from '$shared/diagram/EditorialDiagram.svelte';
  import { findDiagram as findNewDiagram } from '$shared/diagram/model/diagram';
  import { DIAGRAMS as ORIGINAL } from '$shared/diagram/diagram';
  import { blockVisuals } from '$shared/diagram/model/registry';
  import TopologyFigure from '$shared/three/TopologyFigure.svelte';
  import { findTopology } from '$shared/three/topology';
  import VideoNote from '$shared/content/components/VideoNote.svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { router } from '$shared/router/router.svelte';
  import { subPath } from '$shared/router/route';
  import PathNav from './components/PathNav.svelte';
  import { blockVideo, chapterOf, findLesson, LESSONS } from '$shared/content/path/content';
  import { nextLesson, previousLesson } from '$shared/state/progress';
  import { progress } from '$shared/state/progress.svelte';

  const parts = $derived(subPath(router.currentHash));
  const lesson = $derived(findLesson(parts[0] ?? null));
  const chapter = $derived(lesson ? chapterOf(lesson.id) : undefined);
  const blocks = $derived(lesson?.blocks ?? []);
  const block = $derived(blocks.find((item) => item.id === parts[1]) ?? blocks[0]);
  const index = $derived(blocks.findIndex((item) => item.id === block?.id) + 1);
  const previous = $derived(previousLesson(LESSONS, lesson?.id ?? ''));
  const next = $derived(nextLesson(LESSONS, lesson?.id ?? ''));
  const lessonDone = $derived(Boolean(lesson && progress.state.done[lesson.id]));
  const videoNote = $derived(block && block.kind !== 'facet' ? blockVideo(block.nodes) : undefined);
  const visuals = $derived(lesson && block ? blockVisuals(lesson.id, block.id) : []);
  const editorial = $derived(
    visuals
      .filter((item) => item.kind === 'editorial')
      .map((item) => findNewDiagram(item.id) ?? ORIGINAL.find((spec) => spec.id === item.id))
      .filter((spec) => spec !== undefined),
  );
  const topologies = $derived(
    visuals
      .filter((item) => item.kind === 'topology')
      .map((item) => findTopology(item.id))
      .filter((spec) => spec !== undefined),
  );

  onMount(() => progress.start());

  $effect(() => {
    if (lesson && progress.state.lastLessonId !== lesson.id) progress.visit(lesson.id);
  });

  function previousBlock() {
    const at = blocks.findIndex((item) => item.id === block?.id);
    if (at > 0 && block) window.location.hash = `${lesson?.href}/${blocks[at - 1]?.id}`;
  }

  function nextBlock() {
    const at = blocks.findIndex((item) => item.id === block?.id);
    if (at >= 0 && at < blocks.length - 1 && block && lesson) {
      window.location.hash = `${lesson.href}/${blocks[at + 1]?.id}`;
    }
  }
</script>

<div class="wrap page">
  {#if lesson && block}
    <p class="breadcrumb">
      {chapter?.title ?? 'Lesson'} <span aria-hidden="true">›</span>
      {lesson.title}
    </p>
    <PageIntro title={block.title} lead={lesson.title} />
    <Panel label={block.title}>
      <PanelSection grow>
        {#if blocks.length > 1}<p class="position">
            Part {index} of {blocks.length} · about {Math.max(1, Math.round(block.words / 220))} min
          </p>{/if}
        <article>
          <ContentNodes nodes={block.nodes} />
        </article>
        {#each editorial as spec (spec.id)}
          <EditorialDiagram {spec} />
        {/each}
        {#each topologies as spec (spec.id)}
          <TopologyFigure {spec} />
        {/each}
        {#if videoNote}
          <VideoNote id={videoNote.id} title={videoNote.title} note={videoNote.note} />
        {/if}
      </PanelSection>
      <PanelSection>
        <div class="actions">
          <Button onclick={() => lesson && progress.complete(lesson.id)}>
            {lessonDone ? 'Done' : 'Mark as done'}
          </Button>
          {#if index > 1}<Button onclick={previousBlock}>Previous part</Button>{/if}
          {#if index < blocks.length}<Button variant="primary" onclick={nextBlock}>
              Next part
            </Button>{/if}
        </div>
      </PanelSection>
    </Panel>
    <PathNav {previous} {next} />
  {:else}
    <PageIntro title="Lesson not found" lead="Choose a lesson from the learning path." />
    <Button href="#/path" variant="primary">Open learning path</Button>
  {/if}
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    padding: var(--space-7) 0 var(--space-8);
  }

  .breadcrumb {
    margin: 0;
    color: var(--color-muted);
    font-size: 14px;
  }

  .breadcrumb span {
    padding: 0 var(--space-2);
  }

  .position {
    margin: 0 0 var(--space-4);
    color: var(--color-muted);
    font-size: 14px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
</style>
