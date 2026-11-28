<!--
@component
The simulator: algorithm and traffic controls, the live scene and the counters.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import IsoDiagram from '$shared/three/IsoDiagram.svelte';
  import SceneStage from '$shared/three/SceneStage.svelte';
  import StageAnchor from '$shared/three/StageAnchor.svelte';
  import Button from '$shared/ui/Button.svelte';
  import RangeSlider from '$shared/ui/RangeSlider.svelte';
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import { ALGORITHMS } from '../model/content';
  import {
    LESSON_LABELS,
    LESSON_STAGE,
    lessonBlocks,
    lessonWires,
    packetPosition,
  } from '../model/geometry';
  import type { SimulatorController } from '../state/simulator.svelte';

  interface Props {
    controller: SimulatorController;
  }

  let { controller }: Props = $props();
</script>

<Panel label="Load balancer simulator">
  {#snippet toolbar()}
    <SegmentedControl
      label="Algorithm"
      options={ALGORITHMS}
      value={controller.algorithm}
      onchange={(value) => (controller.algorithm = value)}
    />
    <RangeSlider
      label="Requests"
      min={1}
      max={8}
      value={controller.rate}
      valueText="{controller.rate} a second"
      onchange={(value) => (controller.rate = value)}
    />
  {/snippet}

  <SceneStage
    stage={LESSON_STAGE}
    label="Three clients send requests through a load balancer to servers A, B and C"
    loadScene={() => import('./SimulatorScene.svelte')}
    sceneProps={{ requests: controller.snapshot.requests, down: controller.down }}
  >
    {#snippet fallback()}
      <IsoDiagram
        stage={LESSON_STAGE}
        blocks={lessonBlocks(controller.down)}
        wires={lessonWires()}
        packets={controller.snapshot.requests.map(packetPosition)}
      />
    {/snippet}
    {#snippet overlay()}
      {#each LESSON_LABELS as label (label.text)}
        <StageAnchor stage={LESSON_STAGE} point={label.point}>
          <span class="label">{label.text}</span>
        </StageAnchor>
      {/each}
    {/snippet}
  </SceneStage>

  {#snippet footer()}
    <div class="actions">
      <Button variant="primary" onclick={() => controller.toggleServerB()}>
        {controller.down.length ? 'Restore server B' : 'Take server B down'}
      </Button>
      <Button onclick={() => (controller.running = !controller.running)}>
        {controller.running ? 'Pause traffic' : 'Run traffic'}
      </Button>
    </div>
    <span class="count">
      Served {controller.snapshot.served}, rejected {controller.snapshot.rejected}
    </span>
  {/snippet}
</Panel>

<style>
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  .count,
  .label {
    font-weight: 500;
  }
</style>
