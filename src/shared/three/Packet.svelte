<!--
@component
A request travelling between blocks. It is drawn on top of the blocks so it is never hidden.
-->
<script lang="ts">
  import { T } from '@threlte/core';
  import type { Vec3 } from './isometric';

  interface Props {
    position: Vec3;
    colour: string;
  }

  let { position, colour }: Props = $props();
</script>

<T.Mesh {position} renderOrder={2} name="packet">
  <T.SphereGeometry args={[0.06, 16, 12]} />
  <T.MeshBasicMaterial color={colour} toneMapped={false} depthTest={false} transparent />
</T.Mesh>
