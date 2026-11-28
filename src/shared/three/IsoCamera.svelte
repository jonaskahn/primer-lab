<!--
@component
The fixed orthographic camera that matches `isometric.ts`. One world unit is 100 stage pixels.
-->
<script lang="ts">
  import { T } from '@threlte/core';
  import { CAMERA_DIRECTION, PIXELS_PER_UNIT, type Stage, type Vec3 } from './isometric';

  interface Props {
    stage: Stage;
  }

  let { stage }: Props = $props();

  const halfWidth = $derived(stage.width / PIXELS_PER_UNIT / 2);
  const halfHeight = $derived(stage.height / PIXELS_PER_UNIT / 2);
  const position = CAMERA_DIRECTION.map((value) => value * 20) as Vec3;
</script>

<T.OrthographicCamera
  makeDefault
  manual
  args={[-halfWidth, halfWidth, halfHeight, -halfHeight, 0.1, 100]}
  {position}
  oncreate={(camera) => camera.lookAt(0, 0, 0)}
/>
