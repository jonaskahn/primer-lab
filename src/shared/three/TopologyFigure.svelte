<!--
@component
An accessible topology figure with an SVG fallback and a lazy loaded three.js scene. Motion can
be paused and stops under reduced motion.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import { prefersReducedMotion } from '$shared/motion/motion';
  import Button from '$shared/ui/Button.svelte';
  import IsoDiagram from './IsoDiagram.svelte';
  import SceneStage from './SceneStage.svelte';
  import StageAnchor from './StageAnchor.svelte';
  import { blocksFor, labelPoints, packetPosition, wiresFor, type TopologySpec } from './topology';

  interface Props {
    spec: TopologySpec;
  }

  let { spec }: Props = $props();
  let moving = $state(!prefersReducedMotion());
  let elapsed = $state(0);
  const labels = $derived(labelPoints(spec));
  const blocks = $derived(blocksFor(spec));
  const wires = $derived(wiresFor(spec));

  $effect(() => {
    if (!moving) return;
    const timer = window.setInterval(() => (elapsed += 0.1), 100);
    return () => window.clearInterval(timer);
  });

  const packet = $derived(packetPosition(spec, elapsed));
</script>

<Panel label={spec.title}>
  {#snippet toolbar()}
    <h2>{spec.summary}</h2>
    <Button onclick={() => (moving = !moving)}>{moving ? 'Pause motion' : 'Play motion'}</Button>
  {/snippet}

  <SceneStage
    stage={spec.stage}
    label={`${spec.title}. ${spec.summary}`}
    loadScene={() => import('./TopologyScene.svelte')}
    sceneProps={{ spec, moving }}
  >
    {#snippet fallback()}
      <IsoDiagram stage={spec.stage} {blocks} {wires} packets={[packet]} />
    {/snippet}
    {#snippet overlay()}
      {#each labels as label (label.id)}
        <StageAnchor stage={spec.stage} point={label.point}>
          <span class="chip">{label.label}</span>
        </StageAnchor>
      {/each}
    {/snippet}
  </SceneStage>
</Panel>

<style>
  h2 {
    font-size: 16px;
    font-weight: 400;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-card);
    color: var(--color-ink);
    max-width: 46%;
    overflow-wrap: anywhere;
    font: 500 13px var(--font-sans);
  }
</style>
