<!--
@component
What the selected block does, what it costs and where to read more.
-->
<script lang="ts">
  import { primerSection } from '$shared/content/primer';
  import type { MapNode } from '../model/nodes';

  interface Props {
    node: MapNode;
  }

  let { node }: Props = $props();
</script>

<div class="details" aria-live="polite">
  <h2>{node.title}</h2>
  <p>{node.summary}</p>
  <h3>Cost of using it</h3>
  <p>{node.cost}</p>
  <a href={primerSection(node.anchor)}>Read this part of the primer</a>
</div>

<style>
  .details {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  h2 {
    font-size: 28px;
  }

  h3 {
    margin-top: var(--space-2);
  }

  h3 + p {
    margin-top: calc(-1 * var(--space-2));
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-underline-offset: 4px;
  }
</style>
