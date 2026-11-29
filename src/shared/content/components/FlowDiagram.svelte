<!--
@component
An accessible SVG architecture diagram with an autoplaying request token. The meaning is in the
static labels and connectors; motion only shows the order of a request.
-->
<script lang="ts">
  import type { DiagramSpec } from '../model/diagrams';
  import { centerScroll } from '$shared/diagram/centerScroll';
  import { routeBetween } from '$shared/diagram/geometry';
  import { prefersReducedMotion } from '$shared/motion/motion';

  interface Props {
    spec: DiagramSpec;
  }

  let { spec }: Props = $props();

  const NODE_HEIGHT = 56;
  const TOKEN_DURATION = 2400;

  interface Edge {
    from?: { x: number; y: number };
    to?: { x: number; y: number };
    path: string;
    token?: { x: number; y: number };
  }

  const edges: Edge[] = $derived(
    spec.edges.map((edge) => {
      const from = spec.nodes.find((node) => node.id === edge.from);
      const to = spec.nodes.find((node) => node.id === edge.to);
      if (!from || !to) return { from: undefined, to: undefined, path: '' };
      const routed = routeBetween(
        { x: from.x, y: from.y, width: from.width ?? 180, height: from.height ?? NODE_HEIGHT },
        { x: to.x, y: to.y, width: to.width ?? 180, height: to.height ?? NODE_HEIGHT },
      );
      return { from: routed.from, to: routed.to, path: routed.path };
    }),
  );

  const tokenEdges = $derived(edges.filter((_, index) => spec.edges[index]?.flow));
  let moving = $state(!prefersReducedMotion());
</script>

<figure class="diagram">
  <figcaption>
    <strong>{spec.title}</strong>
    <span>{spec.summary}</span>
  </figcaption>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="scroller diagram-scroller"
    style:--diagram-width={`${spec.width}px`}
    use:centerScroll
    tabindex="0"
    role="region"
    aria-label={`${spec.title}, scroll sideways if needed`}
  >
    <svg
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      role="img"
      aria-labelledby={`${spec.id}-title`}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={`${spec.id}-title`}>{spec.title}</title>
      <desc id={`${spec.id}-desc`}>{spec.summary}</desc>

      <defs>
        <marker
          id={`${spec.id}-arrow`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-muted)" />
        </marker>
      </defs>

      <g class="wires">
        {#each spec.edges as edge, index (index)}
          {@const line = edges[index]}
          {#if line?.path}
            <path
              d={line.path}
              class:secondary={edge.secondary}
              marker-end={`url(#${spec.id}-arrow)`}
            />
          {/if}
        {/each}
      </g>

      {#if moving}
        <g class="tokens" aria-hidden="true">
          {#each tokenEdges as edge, index (index)}
            <circle
              r="6"
              class="token"
              style:animation-delay={`${index * 180}ms`}
              style:animation-duration={`${TOKEN_DURATION}ms`}
            >
              <animateMotion
                dur={`${TOKEN_DURATION}ms`}
                repeatCount="indefinite"
                path={edge.path}
                begin={`${index * 180}ms`}
              />
            </circle>
          {/each}
        </g>
      {/if}

      <g class="nodes">
        {#each spec.nodes as node (node.id)}
          <g
            class="node"
            class:client={node.kind === 'client'}
            class:store={node.kind === 'store'}
            class:cache={node.kind === 'cache'}
            class:queue={node.kind === 'queue'}
            class:external={node.kind === 'external'}
            class:focal={node.focal}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.width ?? 180}
              height={node.height ?? NODE_HEIGHT}
              rx="8"
            />
            <text
              x={node.x + (node.width ?? 180) / 2}
              y={node.y + (node.height ?? NODE_HEIGHT) / 2 + 5}
              text-anchor="middle"
            >
              {node.label}
            </text>
          </g>
        {/each}
      </g>
    </svg>
  </div>

  <div class="controls">
    <button type="button" onclick={() => (moving = !moving)}>
      {moving ? 'Pause motion' : 'Play motion'}
    </button>
    <span>{moving ? 'A dot follows one request through the system.' : 'Motion paused.'}</span>
  </div>
</figure>

<style>
  .diagram {
    margin: 0 0 var(--space-6);
    padding: 0;
    max-width: none;
  }

  figcaption {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-3);
    align-items: baseline;
    margin-bottom: var(--space-3);
  }

  figcaption strong {
    font-size: 16px;
    font-weight: 500;
  }

  figcaption span {
    color: var(--color-muted);
    font-size: 14px;
  }

  .scroller {
    overflow-x: auto;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-stage);
  }

  svg {
    display: block;
    width: 100%;
    min-width: var(--diagram-width);
    height: auto;
    margin-inline: auto;
  }

  .wires path {
    fill: none;
    stroke: var(--color-wire);
    stroke-width: 2;
  }

  .wires path.secondary {
    stroke-dasharray: 6 5;
    opacity: 0.7;
  }

  .node rect {
    fill: var(--color-card);
    stroke: var(--color-line-strong);
    stroke-width: 1.5;
  }

  .node.client rect {
    fill: var(--color-ink);
  }

  .node.client text {
    fill: var(--color-ground);
  }

  .node.store rect,
  .node.cache rect,
  .node.queue rect,
  .node.external rect {
    fill: var(--color-stage);
  }

  .node.focal rect {
    stroke: var(--color-action);
    stroke-width: 3;
  }

  .node text {
    fill: var(--color-ink);
    font: 500 15px var(--font-sans);
  }

  .token {
    fill: var(--color-action);
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-3);
    align-items: center;
    margin-top: var(--space-3);
  }

  .controls button {
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 14px var(--font-sans);
    cursor: pointer;
  }

  .controls span {
    color: var(--color-muted);
    font-size: 14px;
  }

  @media (prefers-reduced-motion: reduce) {
    .tokens {
      display: none;
    }
  }
</style>
