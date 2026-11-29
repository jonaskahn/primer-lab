<!--
@component
One box on the architecture board. Its state is shown by border style and by words.
-->
<script lang="ts">
  import { BOARD, type BoardNodeView } from '../model/board';

  interface Props {
    node: BoardNodeView;
  }

  let { node }: Props = $props();
</script>

<div
  class="node {node.state}"
  data-node={node.id}
  style:left="{(node.x / BOARD.width) * 100}%"
  style:top="{(node.y / BOARD.height) * 100}%"
  style:width="{(node.width / BOARD.width) * 100}%"
  style:height="{(node.height / BOARD.height) * 100}%"
>
  <strong>{node.title}</strong>
  <span>{node.note}</span>
</div>

<style>
  .node {
    position: absolute;
    display: flex;
    flex-direction: column;
    width: 19%;
    min-height: 64px;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-m);
    background: var(--color-card);
    justify-content: center;
    line-height: 1.4;
    transform: translate(-50%, -50%);
  }

  .off {
    border-style: dashed;
    background: var(--color-stage);
    color: var(--color-muted);
  }

  .over {
    border: 2px solid var(--color-action);
  }

  strong {
    font-weight: 500;
  }

  span {
    font-size: 14px;
  }
</style>
