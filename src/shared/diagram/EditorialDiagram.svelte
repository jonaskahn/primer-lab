<!--
@component
An accessible SVG diagram: orthogonal connectors drawn before boxes, masked arrow labels and at
most two focal elements. All colour comes from design tokens.
-->
<script lang="ts">
  import type { DiagramSpec } from './diagram';
  import { centerScroll } from './centerScroll';
  import { labelBox, labelPoint, routeBetween } from './geometry';

  interface Props {
    spec: DiagramSpec;
  }

  let { spec }: Props = $props();

  const nodeById = $derived(new Map(spec.nodes.map((node) => [node.id, node])));
  const connectors = $derived(
    spec.edges.flatMap((edge) => {
      const from = nodeById.get(edge.from);
      const to = nodeById.get(edge.to);
      if (!from || !to) return [];
      const routed = routeBetween(from, to);
      const point = labelPoint(routed.points);
      const x = point.x + (edge.labelDx ?? 0);
      const y = point.y + (edge.labelDy ?? 0);
      return [
        {
          key: `${edge.from}-${edge.to}`,
          path: routed.path,
          label: edge.label,
          secondary: edge.secondary,
          labelX: x,
          labelY: y,
          labelWidth: labelBox({ x, y }, edge.label ?? '').width,
        },
      ];
    }),
  );
</script>

<figure class="diagram">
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
      aria-labelledby={`${spec.id}-title ${spec.id}-desc`}
    >
      <title id={`${spec.id}-title`}>{spec.title}</title>
      <desc id={`${spec.id}-desc`}>{spec.description}</desc>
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
      <g class="wires" aria-hidden="true">
        {#each connectors as connector (connector.key)}
          <path
            class:secondary={connector.secondary}
            d={connector.path}
            marker-end={`url(#${spec.id}-arrow)`}
          />
          {#if connector.label}
            <rect
              class="mask"
              x={connector.labelX - connector.labelWidth / 2}
              y={connector.labelY - 10}
              width={connector.labelWidth}
              height="20"
              rx="2"
            />
            <text x={connector.labelX} y={connector.labelY + 4} text-anchor="middle">
              {connector.label}
            </text>
          {/if}
        {/each}
      </g>
      <g class="nodes">
        {#each spec.nodes as node (node.id)}
          <g class:focal={node.focal}>
            <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="8" />
            <text x={node.x + node.width / 2} y={node.y + node.height / 2 + 5} text-anchor="middle">
              {node.label}
            </text>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <figcaption>{spec.description}</figcaption>
</figure>

<style>
  .diagram {
    margin: 0 0 var(--space-6);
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
    opacity: 0.75;
  }

  .mask {
    fill: var(--color-stage);
  }

  .wires text {
    fill: var(--color-muted);
    font: 500 13px var(--font-sans);
    letter-spacing: 0.04em;
  }

  .nodes rect {
    fill: var(--color-card);
    stroke: var(--color-line-strong);
    stroke-width: 1.5;
  }

  .nodes text {
    fill: var(--color-ink);
    font: 500 15px var(--font-sans);
  }

  .nodes .focal rect {
    stroke: var(--color-action);
    stroke-width: 3;
  }

  figcaption {
    margin-top: var(--space-3);
    color: var(--color-muted);
    font-size: 14px;
  }
</style>
