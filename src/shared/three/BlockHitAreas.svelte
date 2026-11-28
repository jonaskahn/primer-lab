<!--
@component
Invisible click targets laid exactly over the blocks, so a block can be picked in the 3D
scene and in the SVG fallback alike. Pointer only: keyboard users use the label buttons.
-->
<script lang="ts">
  import { blockOutline, polygonPoints, type IsoBlock, type Stage } from './isometric';

  interface Props {
    stage: Stage;
    blocks: IsoBlock[];
    onpick: (id: string) => void;
  }

  let { stage, blocks, onpick }: Props = $props();

  const ordered = $derived([...blocks].sort((a, b) => a.ground.y - b.ground.y));
</script>

<svg viewBox="0 0 {stage.width} {stage.height}">
  {#each ordered as block (block.id)}
    <g data-hit={block.id}>
      {#each Object.values(blockOutline(block)) as face, index (index)}
        <polygon aria-hidden="true" points={polygonPoints(face)} onclick={() => onpick(block.id)} />
      {/each}
    </g>
  {/each}
</svg>

<style>
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  polygon {
    fill: transparent;
    cursor: pointer;
    pointer-events: all;
  }
</style>
