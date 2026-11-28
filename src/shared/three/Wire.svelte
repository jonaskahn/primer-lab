<!--
@component
A one pixel line through a list of world positions.
-->
<script lang="ts">
  import { T } from '@threlte/core';
  import { BufferGeometry, Vector3 } from 'three';
  import type { Vec3 } from './isometric';

  interface Props {
    points: Vec3[];
    colour: string;
  }

  let { points, colour }: Props = $props();

  const geometry = $derived(
    new BufferGeometry().setFromPoints(points.map((point) => new Vector3(...point))),
  );

  $effect(() => {
    const current = geometry;
    return () => current.dispose();
  });
</script>

<T.Line {geometry} name="wire">
  <T.LineBasicMaterial color={colour} />
</T.Line>
