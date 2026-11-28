<!--
@component
Reads the primer appendix: powers of two, latency numbers, extra questions and references.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Split from '$shared/layout/Split.svelte';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import { hrefForParam } from '$shared/router/route';
  import { router } from '$shared/router/router.svelte';
  import { findSection, SECTIONS } from './model/content';

  const section = $derived(findSection(router.query.get('section')));
</script>

<div class="wrap page">
  <PageIntro
    title="Appendix"
    lead="Numbers, extra questions and further reading from the primer."
  />

  <Split>
    {#snippet major()}
      {#if section}
        <Panel label={section.title}>
          <PanelSection grow>
            <ContentNodes nodes={section.nodes} />
          </PanelSection>
        </Panel>
      {/if}
    {/snippet}
    {#snippet minor()}
      <Panel label="Sections">
        <PanelSection grow>
          <nav class="list" aria-label="Appendix sections">
            {#each SECTIONS as item (item.id)}
              <a
                href={hrefForParam('appendix', 'section', item.id)}
                aria-current={item.id === section?.id ? 'page' : undefined}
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
