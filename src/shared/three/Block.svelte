<!--
@component
One isometric block in a Threlte scene, with its contact shadow. The active block lifts and
takes the accent colour on top. A block that is down is drawn as a red wire frame.
-->
<script lang="ts">
  import { T, useTask } from '@threlte/core';
  import { BoxGeometry, EdgesGeometry } from 'three';
  import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
  import { untrack } from 'svelte';
  import { prefersReducedMotion } from '$shared/motion/motion';
  import { blockPoint, blockSize, toWorld, type IsoBlock, type Stage } from './isometric';
  import { paintFaces } from './paintFaces';
  import type { ScenePalette } from './palette.svelte';

  interface Props {
    stage: Stage;
    block: IsoBlock;
    palette: ScenePalette;
  }

  let { stage, block, palette }: Props = $props();

  const LIFT = 0.1;
  const still = prefersReducedMotion();
  const target = $derived(block.tone === 'active' ? LIFT : 0);
  let eased = $state(untrack(() => target));
  const lift = $derived(still ? target : eased);

  useTask(
    (delta) => {
      const next = eased + (target - eased) * Math.min(1, delta * 12);
      eased = Math.abs(target - next) < 0.001 ? target : next;
    },
    { running: () => !still && eased !== target },
  );

  const size = $derived(blockSize(block));
  const centre = $derived(blockPoint(stage, block, 0));
  const shadowAt = $derived(
    toWorld(stage, { x: block.ground.x + 16, y: block.ground.y + 8 }, 0.001),
  );

  const geometry = $derived.by(() => {
    const next = new RoundedBoxGeometry(size.side, size.height, size.side, 3, 0.05);
    const top = block.tone === 'active' ? palette.action : palette.top;
    paintFaces(next, { top, left: palette.left, right: palette.right });
    return next;
  });

  const outline = $derived(new EdgesGeometry(new BoxGeometry(size.side, size.height, size.side)));

  $effect(() => {
    const current = [geometry, outline];
    return () => current.forEach((item) => item.dispose());
  });
</script>

<T.Mesh position={shadowAt} rotation.x={-Math.PI / 2}>
  <T.PlaneGeometry args={[size.side, size.side]} />
  <T.MeshBasicMaterial
    color={palette.shadow}
    opacity={palette.shadowStrength}
    transparent
    depthWrite={false}
  />
</T.Mesh>

<T.Group position={[centre[0], size.height / 2 + lift, centre[2]]} name={block.id}>
  {#if block.tone === 'down'}
    <T.LineSegments geometry={outline}>
      <T.LineBasicMaterial color={palette.action} />
    </T.LineSegments>
  {:else}
    <T.Mesh {geometry}>
      <T.MeshBasicMaterial vertexColors toneMapped={false} />
    </T.Mesh>
  {/if}
</T.Group>
