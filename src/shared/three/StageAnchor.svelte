<!--
@component
Centres HTML content on a stage pixel position, scaling with the stage.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Point, Stage } from './isometric';

  interface Props {
    stage: Stage;
    point: Point;
    children: Snippet;
  }

  let { stage, point, children }: Props = $props();
</script>

<div
  class="anchor"
  style:left="{(point.x / stage.width) * 100}%"
  style:top="{(point.y / stage.height) * 100}%"
>
  {@render children()}
</div>

<style>
  .anchor {
    position: absolute;
    max-width: 46%;
    overflow-wrap: anywhere;
    transform: translate(-50%, -50%);
  }
</style>
