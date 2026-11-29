<!--
@component
The diagram of the design under test, with the traffic control and the verdict.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import SegmentedControl from '$shared/ui/SegmentedControl.svelte';
  import { BOARD, boardNodes, boardWires } from '../model/board';
  import { centerScroll } from '$shared/diagram/centerScroll';
  import { verdict, type Evaluation, type Parts } from '../model/capacity';
  import { TRAFFIC_LEVELS } from '../model/content';
  import BoardNode from './BoardNode.svelte';

  interface Props {
    multiplier: number;
    parts: Parts;
    evaluation: Evaluation;
    onmultiplier: (multiplier: number) => void;
  }

  let { multiplier, parts, evaluation, onmultiplier }: Props = $props();
  const nodes = $derived(boardNodes(evaluation, parts));
  const wires = $derived(boardWires(parts, nodes));
</script>

<Panel label="Architecture board">
  {#snippet toolbar()}
    <SegmentedControl
      label="Traffic level"
      options={TRAFFIC_LEVELS}
      value={multiplier}
      onchange={onmultiplier}
    />
    <span class="readout">
      {evaluation.reads} reads and {evaluation.writes} writes a second
    </span>
  {/snippet}

  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="scroller diagram-scroller"
    style:--diagram-width={`${BOARD.width}px`}
    use:centerScroll
    tabindex="0"
    role="region"
    aria-label="Architecture board, scroll sideways if needed"
  >
    <div class="board" style:aspect-ratio="{BOARD.width} / {BOARD.height}">
      <svg viewBox="0 0 {BOARD.width} {BOARD.height}" aria-hidden="true">
        {#each wires as wire (wire.path)}
          <path class:off={!wire.active} d={wire.path} />
        {/each}
      </svg>
      {#each nodes as node (node.id)}
        <BoardNode {node} />
      {/each}
    </div>
  </div>

  {#snippet footer()}
    <p class="verdict" aria-live="polite">{verdict(evaluation)}</p>
  {/snippet}
</Panel>

<style>
  .readout {
    font-weight: 500;
  }

  .scroller {
    display: flex;
    flex-grow: 1;
    align-items: center;
    overflow-x: auto;
    background: var(--color-stage);
  }

  .board {
    position: relative;
    flex-shrink: 0;
    width: 100%;
    min-width: var(--diagram-width);
    margin-inline: auto;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  path {
    fill: none;
    stroke: var(--color-line-strong);
    stroke-width: 1.5;
  }

  path.off {
    opacity: 0.35;
    stroke-dasharray: 4 6;
  }

  .verdict {
    max-width: none;
    font-size: 18px;
    font-weight: 500;
  }
</style>
