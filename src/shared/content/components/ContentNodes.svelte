<!--
@component
Renders the generated node tree as readable prose, lists, tables, code and images.
-->
<script lang="ts">
  import type { Node } from '../model/nodes';
  import Figure from './Figure.svelte';
  import InlineText from './InlineText.svelte';

  interface Props {
    nodes: Node[];
  }

  let { nodes }: Props = $props();
</script>

{#each nodes as node, index (index)}
  {#if node.type === 'heading'}
    {#if node.level === 3}<h3 id={node.id}>{node.text}</h3>{:else if node.level === 4}<h4
        id={node.id}
      >
        {node.text}
      </h4>{:else}<h3 id={node.id}>{node.text}</h3>{/if}
  {:else if node.type === 'paragraph'}
    <p><InlineText parts={node.content} /></p>
  {:else if node.type === 'quote'}
    <blockquote><InlineText parts={node.content} /></blockquote>
  {:else if node.type === 'list'}
    <ul class:sublist={node.depth > 0}>
      {#each node.items as item, itemIndex (itemIndex)}
        <li><InlineText parts={item} /></li>
      {/each}
    </ul>
  {:else if node.type === 'code'}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <pre tabindex="0" role="region" aria-label="Code block"><code>{node.text}</code></pre>
  {:else if node.type === 'figure'}
    <Figure src={node.src} alt={node.alt} caption={node.caption} source={node.source} />
  {:else if node.type === 'table'}
    <div class="table-scroll">
      <table>
        <tbody>
          {#each node.rows as row, rowIndex (rowIndex)}
            <tr>
              {#each row as cell, cellIndex (cellIndex)}
                {#if rowIndex === 0}<th scope="col"><InlineText parts={cell} /></th>{:else}<td>
                    <InlineText parts={cell} />
                  </td>{/if}
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
{/each}

<style>
  p,
  ul,
  blockquote,
  pre,
  .table-scroll {
    margin: 0 0 var(--space-4);
    max-width: 70ch;
  }

  h3,
  h4 {
    margin: var(--space-6) 0 var(--space-3);
    scroll-margin-top: var(--space-8);
  }

  h3 {
    font-size: 20px;
    font-weight: 500;
  }

  h4 {
    font-size: 16px;
    font-weight: 500;
  }

  ul {
    padding-left: var(--space-5);
  }

  .sublist {
    margin-left: var(--space-5);
  }

  li {
    margin-bottom: var(--space-1);
  }

  blockquote {
    padding-left: var(--space-4);
    border-left: 2px solid var(--color-line-strong);
    color: var(--color-muted);
  }

  pre {
    overflow-x: auto;
    padding: var(--space-4);
    border-radius: var(--radius-s);
    background: var(--color-stage);
    font-size: 13px;
    line-height: 1.5;
    max-width: none;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.92em;
  }

  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 14px;
  }

  th,
  td {
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-line);
    text-align: left;
    vertical-align: top;
  }

  th {
    font-weight: 500;
  }

  .table-scroll {
    overflow-x: auto;
    max-width: none;
  }
</style>
