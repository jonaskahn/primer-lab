<!--
@component
Reads the six object-oriented design solutions with their Python source.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Split from '$shared/layout/Split.svelte';
  import { hrefForParam } from '$shared/router/route';
  import { router } from '$shared/router/router.svelte';
  import { findSolution, SOLUTIONS } from './model/content';

  const solution = $derived(findSolution(router.query.get('id')));
</script>

<div class="wrap page">
  <PageIntro
    title="Object-oriented design"
    lead="Six interview problems with the reference implementation. Select one to read the code."
  />

  <Split>
    {#snippet major()}
      {#if solution}
        <Panel label={solution.title}>
          <PanelSection grow>
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <pre tabindex="0" role="region" aria-label="Python source code"><code
                >{solution.code}</code
              ></pre>
          </PanelSection>
        </Panel>
      {/if}
    {/snippet}
    {#snippet minor()}
      <Panel label="Solutions">
        <PanelSection grow>
          <nav class="list" aria-label="Object-oriented solutions">
            {#each SOLUTIONS as item (item.id)}
              <a
                href={hrefForParam('ood', 'id', item.id)}
                aria-current={item.id === solution?.id ? 'page' : undefined}
              >
                {item.title}
              </a>
            {/each}
          </nav>
        </PanelSection>
      </Panel>
    {/snippet}
  </Split>
</div>

<style>
  .page {
    padding: var(--space-7) 0 var(--space-8);
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  pre {
    overflow-x: auto;
    margin: 0;
    padding: var(--space-4);
    border-radius: var(--radius-s);
    background: var(--color-stage);
    font-size: 13px;
    line-height: 1.5;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }

  a {
    color: var(--color-ink);
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  a[aria-current='page'] {
    font-weight: 500;
    text-decoration-thickness: 2px;
  }
</style>
