<!--
@component
The map panel: the scene, a label button for every block and the control that pauses motion.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import { prefersReducedMotion } from '$shared/motion/motion';
  import BlockHitAreas from '$shared/three/BlockHitAreas.svelte';
  import IsoDiagram from '$shared/three/IsoDiagram.svelte';
  import SceneStage from '$shared/three/SceneStage.svelte';
  import StageAnchor from '$shared/three/StageAnchor.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { labelPoint, MAP_STAGE, mapBlocks, mapWires } from '../model/geometry';
  import { MAP_NODES, type MapNodeId } from '../model/nodes';

  interface Props {
    selected: MapNodeId;
    onselect: (id: MapNodeId) => void;
  }

  let { selected, onselect }: Props = $props();

  let moving = $state(!prefersReducedMotion());
  const nodes = Object.values(MAP_NODES);
</script>

<Panel label="Request map">
  {#snippet toolbar()}
    <h2>The path of one request</h2>
    <Button onclick={() => (moving = !moving)}>{moving ? 'Pause motion' : 'Play motion'}</Button>
  {/snippet}

  <SceneStage
    stage={MAP_STAGE}
    label="Client, DNS, CDN, load balancer, reverse proxy, app layer, cache, database and queue joined by request lines"
    loadScene={() => import('./RequestMapScene.svelte')}
    sceneProps={{ selected, moving }}
  >
    {#snippet fallback()}
      <IsoDiagram stage={MAP_STAGE} blocks={mapBlocks(selected)} wires={mapWires()} />
    {/snippet}
    {#snippet overlay()}
      <BlockHitAreas
        stage={MAP_STAGE}
        blocks={mapBlocks(selected)}
        onpick={(id) => onselect(id as MapNodeId)}
      />
      {#each nodes as node (node.id)}
        <StageAnchor stage={MAP_STAGE} point={labelPoint(node.id)}>
          <button
            type="button"
            class="chip"
            aria-pressed={node.id === selected}
            onclick={() => onselect(node.id)}
          >
            {node.label}
          </button>
        </StageAnchor>
      {/each}
    {/snippet}
  </SceneStage>
</Panel>

<style>
  .chip {
    min-height: 44px;
    padding: 0 14px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-card);
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .chip:hover {
    border-color: var(--color-ink);
  }

  .chip[aria-pressed='true'] {
    border-color: var(--color-ink);
    background: var(--color-ink);
    color: var(--color-ground);
  }
</style>
