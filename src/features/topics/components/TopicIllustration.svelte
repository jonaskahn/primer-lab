<!--
@component
A small interactive 3D illustration of the current topic, with a pause control and an SVG fallback.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import { prefersReducedMotion } from '$shared/motion/motion';
  import BlockHitAreas from '$shared/three/BlockHitAreas.svelte';
  import IsoDiagram from '$shared/three/IsoDiagram.svelte';
  import SceneStage from '$shared/three/SceneStage.svelte';
  import StageAnchor from '$shared/three/StageAnchor.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { TOPIC_STAGE, topicBlocks, topicLabelPoint, topicWires } from '../model/geometry';

  interface Props {
    title: string;
    options: { id: string; label: string }[];
    active: string;
    onpick: (id: string) => void;
  }

  let { title, options, active, onpick }: Props = $props();

  let moving = $state(!prefersReducedMotion());
</script>

<Panel label="Topic illustration">
  {#snippet toolbar()}
    <h2>Where a request goes</h2>
    <Button onclick={() => (moving = !moving)}>{moving ? 'Pause motion' : 'Play motion'}</Button>
  {/snippet}

  <SceneStage
    stage={TOPIC_STAGE}
    label={`${title}: a request moves from the source through a router to a chosen destination`}
    loadScene={() => import('./TopicScene.svelte')}
    sceneProps={{ active, moving }}
  >
    {#snippet fallback()}
      <IsoDiagram stage={TOPIC_STAGE} blocks={topicBlocks(active)} wires={topicWires()} />
    {/snippet}
    {#snippet overlay()}
      <BlockHitAreas stage={TOPIC_STAGE} blocks={topicBlocks(active)} onpick={(id) => onpick(id)} />
      {#each options as option (option.id)}
        <StageAnchor stage={TOPIC_STAGE} point={topicLabelPoint(option.id)}>
          <button
            type="button"
            class="chip"
            aria-pressed={option.id === active}
            onclick={() => onpick(option.id)}
          >
            {option.label}
          </button>
        </StageAnchor>
      {/each}
    {/snippet}
  </SceneStage>
</Panel>

<style>
  .chip {
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-card);
    color: var(--color-ink);
    font: 500 13px var(--font-sans);
    cursor: pointer;
  }

  .chip[aria-pressed='true'] {
    border-color: var(--color-ink);
    background: var(--color-ink);
    color: var(--color-ground);
  }
</style>
