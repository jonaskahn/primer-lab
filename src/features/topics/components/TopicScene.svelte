<!--
@component
The Threlte scene of a topic: one request travels from a source through a router to a destination.
-->
<script lang="ts">
  import { useTask } from '@threlte/core';
  import Block from '$shared/three/Block.svelte';
  import { currentPalette } from '$shared/three/palette.svelte';
  import Packet from '$shared/three/Packet.svelte';
  import Wire from '$shared/three/Wire.svelte';
  import { TOPIC_STAGE, topicBlocks, topicPacketPositions, topicWires } from '../model/geometry';

  interface Props {
    active: string;
    moving: boolean;
  }

  let { active, moving }: Props = $props();

  const wires = topicWires();
  const palette = $derived(currentPalette());
  const blocks = $derived(topicBlocks(active));
  let elapsed = $state(0);

  useTask(
    (delta) => {
      elapsed += delta;
    },
    { running: () => moving },
  );

  const packets = $derived(topicPacketPositions(elapsed, active));
</script>

{#each wires as wire, index (index)}
  <Wire points={wire} colour={palette.wire} />
{/each}
{#each blocks as block (block.id)}
  <Block stage={TOPIC_STAGE} {block} {palette} />
{/each}
{#each packets as position, index (index)}
  <Packet {position} colour={palette.action} />
{/each}
