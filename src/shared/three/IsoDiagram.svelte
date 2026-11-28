<!--
@component
The flat SVG drawing of a scene, built from the same blocks and world positions as the 3D
version. Used when WebGL is unavailable and while the 3D scene loads.
-->
<script lang="ts">
  import {
    blockOutline,
    polygonPoints,
    toStage,
    type IsoBlock,
    type Stage,
    type Vec3,
  } from './isometric';

  interface Props {
    stage: Stage;
    blocks: IsoBlock[];
    wires: Vec3[][];
    packets?: Vec3[];
  }

  let { stage, blocks, wires, packets = [] }: Props = $props();

  const ordered = $derived([...blocks].sort((a, b) => a.ground.y - b.ground.y));
</script>

<svg viewBox="0 0 {stage.width} {stage.height}" aria-hidden="true">
  {#each wires as wire, index (index)}
    <polyline class="wire" points={polygonPoints(wire.map((point) => toStage(stage, point)))} />
  {/each}
  {#each ordered as block (block.id)}
    {@const faces = blockOutline(block)}
    <g class={block.tone} data-block={block.id}>
      <polygon
        class="shadow"
        points={polygonPoints(faces.top)}
        transform="translate(16 {block.height + 8})"
      />
      <polygon class="face left" points={polygonPoints(faces.left)} />
      <polygon class="face right" points={polygonPoints(faces.right)} />
      <polygon class="face top" points={polygonPoints(faces.top)} />
    </g>
  {/each}
  {#each packets as packet, index (index)}
    {@const at = toStage(stage, packet)}
    <circle class="packet" cx={at.x} cy={at.y} r="6" />
  {/each}
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .wire {
    fill: none;
    stroke: var(--color-wire);
    stroke-width: 1.5;
  }

  .shadow {
    fill: var(--color-shadow);
    opacity: var(--shadow-strength);
  }

  .face {
    stroke: var(--color-line-strong);
    stroke-linejoin: round;
  }

  .top {
    fill: var(--color-block-top);
  }

  .left {
    fill: var(--color-block-left);
  }

  .right {
    fill: var(--color-block-right);
  }

  .active .top {
    fill: var(--color-action);
  }

  .down .face {
    fill: none;
    stroke: var(--color-action);
    stroke-width: 2;
    stroke-dasharray: 6 6;
  }

  .packet {
    fill: var(--color-action);
  }
</style>
