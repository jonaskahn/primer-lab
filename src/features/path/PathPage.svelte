<!--
@component
The learning path: depth choice, progress and a link to the next lesson.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Split from '$shared/layout/Split.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { CHAPTERS, LESSONS } from '$shared/content/path/content';
  import { chapterDone, DEPTHS, resumeLesson, totalDone } from '$shared/state/progress';
  import { progress } from '$shared/state/progress.svelte';

  const next = $derived(resumeLesson(progress.state, LESSONS));
  const done = $derived(totalDone(progress.state, LESSONS));

  onMount(() => progress.start());
</script>

<div class="wrap page">
  <PageIntro
    title="Your learning path"
    lead="Eight chapters, from the first trade-off to eight worked designs. Pick a depth and continue where you left off."
  >
    {#snippet actions()}
      {#if next}<Button variant="primary" href={next.href}>Continue: {next.title}</Button>{/if}
      <Button href="#/map">Open request map</Button>
    {/snippet}
  </PageIntro>

  <Split>
    {#snippet major()}
      <Panel label="Chapters">
        <PanelSection grow>
          <ol class="chapters">
            {#each CHAPTERS as chapter (chapter.id)}
              <li>
                <a href={chapter.lessons[0]?.href ?? '#/path'}>
                  <strong>{chapter.title}</strong>
                  <span>
                    {chapterDone(progress.state, LESSONS, chapter.id)} of {chapter.lessons.length} done
                  </span>
                </a>
                <p>{chapter.lead}</p>
              </li>
            {/each}
          </ol>
        </PanelSection>
      </Panel>
    {/snippet}
    {#snippet minor()}
      <Panel label="Your plan">
        <PanelSection grow>
          <p class="progress">{done} of {LESSONS.length} lessons done</p>
          <div class="depths" role="group" aria-label="Study depth">
            {#each DEPTHS as depth (depth.value)}
              <button
                type="button"
                class:selected={progress.state.depth === depth.value}
                aria-pressed={progress.state.depth === depth.value}
                onclick={() => progress.setDepth(depth.value)}
              >
                {depth.label}
              </button>
            {/each}
          </div>
          <p class="advice">
            {DEPTHS.find((depth) => depth.value === progress.state.depth)?.advice}
          </p>
          <Button onclick={() => progress.reset()}>Reset progress</Button>
        </PanelSection>
      </Panel>
    {/snippet}
  </Split>
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-7);
    padding: var(--space-7) 0 var(--space-8);
  }

  .chapters {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li a {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-3);
    min-height: 44px;
  }

  li p {
    margin: var(--space-2) 0 0;
    color: var(--color-muted);
    font-size: 14px;
  }

  .progress {
    margin: 0 0 var(--space-4);
  }

  .depths {
    display: flex;
    gap: var(--space-2);
  }

  .depths button {
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .depths button.selected {
    border-color: var(--color-ink);
    background: var(--color-ink);
    color: var(--color-ground);
  }

  .advice {
    margin: var(--space-4) 0;
    color: var(--color-muted);
    font-size: 14px;
  }
</style>
