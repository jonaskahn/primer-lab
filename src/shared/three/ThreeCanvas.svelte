<!--
@component
The WebGL canvas with the shared camera. This file and the scenes load lazily, so three.js
stays out of the first download.
-->
<script lang="ts" generics="SceneProps extends Record<string, unknown>">
  import { Canvas } from '@threlte/core';
  import type { Component } from 'svelte';
  import { NoToneMapping } from 'three';
  import IsoCamera from './IsoCamera.svelte';
  import type { Stage } from './isometric';

  interface Props {
    stage: Stage;
    scene: Component<SceneProps>;
    sceneProps: SceneProps;
  }

  let { stage, scene: Scene, sceneProps }: Props = $props();
</script>

<Canvas toneMapping={NoToneMapping}>
  <IsoCamera {stage} />
  <Scene {...sceneProps} />
</Canvas>
