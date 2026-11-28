<!--
@component
The Threlte scene of the lesson: blocks, wires and the requests currently in flight.
-->
<script lang="ts">
  import Block from '$shared/three/Block.svelte';
  import { currentPalette } from '$shared/three/palette.svelte';
  import Packet from '$shared/three/Packet.svelte';
  import Wire from '$shared/three/Wire.svelte';
  import { LESSON_STAGE, lessonBlocks, lessonWires, packetPosition } from '../model/geometry';
  import type { Request } from '../model/loadBalancer';

  interface Props {
    requests: Request[];
    down: number[];
  }

  let { requests, down }: Props = $props();

  const wires = lessonWires();
  const palette = $derived(currentPalette());
  const blocks = $derived(lessonBlocks(down));
</script>

{#each wires as wire, index (index)}
  <Wire points={wire} colour={palette.wire} />
{/each}
{#each blocks as block (block.id)}
  <Block stage={LESSON_STAGE} {block} {palette} />
{/each}
{#each requests as request (request.id)}
  <Packet position={packetPosition(request)} colour={palette.action} />
{/each}
