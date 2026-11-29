<!--
@component
A fixed ratio stage that shows a 3D scene with HTML labels on top. It shows the SVG fallback
while the scene loads, if loading fails, and when WebGL is unavailable.
-->
<script lang="ts" generics="SceneProps extends Record<string, unknown>">
  import type { Component, Snippet } from 'svelte';
  import type { Stage } from './isometric';
  import { centerScroll } from '$shared/diagram/centerScroll';
  import { isWebGLAvailable } from './webgl';

  interface Props {
    stage: Stage;
    label: string;
    loadScene: () => Promise<{ default: Component<SceneProps> }>;
    sceneProps: SceneProps;
    fallback: Snippet;
    overlay?: Snippet;
  }

  let { stage, label, loadScene, sceneProps, fallback, overlay }: Props = $props();

  // svelte-ignore state_referenced_locally
  const loading = isWebGLAvailable()
    ? Promise.all([import('./ThreeCanvas.svelte'), loadScene()])
    : null;
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  class="scroller diagram-scroller"
  style:--diagram-width={`${stage.width}px`}
  use:centerScroll
  tabindex="0"
  role="region"
  aria-label="Diagram, scroll sideways if needed"
>
  <div class="stage" style:aspect-ratio="{stage.width} / {stage.height}">
    <div class="picture" role="img" aria-label={label}>
      {#if loading}
        {#await loading}
          {@render fallback()}
        {:then [canvas, scene]}
          <canvas.default {stage} scene={scene.default} {sceneProps} />
        {:catch}
          {@render fallback()}
        {/await}
      {:else}
        {@render fallback()}
      {/if}
    </div>
    {@render overlay?.()}
  </div>
</div>

<style>
  .scroller {
    display: flex;
    flex-grow: 1;
    align-items: center;
    overflow-x: auto;
    background: var(--color-stage);
  }

  .stage {
    position: relative;
    flex-shrink: 0;
    width: 100%;
    min-width: var(--diagram-width);
    margin-inline: auto;
  }

  .picture {
    position: absolute;
    inset: 0;
  }
</style>
