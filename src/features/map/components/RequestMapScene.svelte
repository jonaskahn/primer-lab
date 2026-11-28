<!--
@component
The Threlte scene of the request map: blocks, wires and packets that loop along three routes.
-->
<script lang="ts">
  import { useTask } from '@threlte/core';
  import Block from '$shared/three/Block.svelte';
  import { currentPalette } from '$shared/three/palette.svelte';
  import Packet from '$shared/three/Packet.svelte';
  import Wire from '$shared/three/Wire.svelte';
  import { flowPositions, MAP_STAGE, mapBlocks, mapWires } from '../model/geometry';
  import type { MapNodeId } from '../model/nodes';

  interface Props {
    selected: MapNodeId;
    moving: boolean;
  }

  let { selected, moving }: Props = $props();

  const wires = mapWires();
  const palette = $derived(currentPalette());
  const blocks = $derived(mapBlocks(selected));
  let elapsed = $state(0);
  const packets = $derived(flowPositions(elapsed));

  useTask(
    (delta) => {
      elapsed += delta;
    },
    { running: () => moving },
  );
</script>

{#each wires as wire, index (index)}
  <Wire points={wire} colour={palette.wire} />
{/each}
{#each blocks as block (block.id)}
  <Block stage={MAP_STAGE} {block} {palette} />
{/each}
{#each packets as position, index (index)}
  <Packet {position} colour={palette.action} />
{/each}
