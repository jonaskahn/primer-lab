<!--
@component
A Threlte scene of a small topology, driven by the same spec as its SVG fallback.
-->
<script lang="ts">
  import { useTask } from '@threlte/core';
  import Block from './Block.svelte';
  import { currentPalette } from './palette.svelte';
  import Packet from './Packet.svelte';
  import Wire from './Wire.svelte';
  import { blocksFor, packetPosition, wiresFor, type TopologySpec } from './topology';

  interface Props {
    spec: TopologySpec;
    moving: boolean;
  }

  let { spec, moving }: Props = $props();

  const wires = $derived(wiresFor(spec));
  const blocks = $derived(blocksFor(spec));
  const palette = $derived(currentPalette());
  let elapsed = $state(0);

  useTask(
    (delta) => {
      elapsed += delta;
    },
    { running: () => moving },
  );

  const packet = $derived(packetPosition(spec, elapsed));
</script>

{#each wires as wire, index (index)}
  <Wire points={wire} colour={palette.wire} />
{/each}
{#each blocks as block (block.id)}
  <Block stage={spec.stage} {block} {palette} />
{/each}
<Packet position={packet} colour={palette.action} />
