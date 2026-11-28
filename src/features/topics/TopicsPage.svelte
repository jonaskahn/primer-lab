<!--
@component
Reads every system design topic from the primer, with local navigation between sections.
-->
<script lang="ts">
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Split from '$shared/layout/Split.svelte';
  import { router } from '$shared/router/router.svelte';
  import { hrefForParam } from '$shared/router/route';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import { APPROACH, findSection, neighbours, TOPIC_LINKS } from './model/content';
  import TopicIllustration from './components/TopicIllustration.svelte';

  const section = $derived(findSection(router.query.get('section')));
  const links = $derived(neighbours(section?.id ?? ''));
  const position = $derived(TOPIC_LINKS.findIndex((link) => link.id === section?.id) + 1);
  const destinations = [
    { id: 'one', label: 'Cache' },
    { id: 'two', label: 'Database' },
    { id: 'three', label: 'Queue' },
  ];
  let picked = $state('two');
</script>

<div class="wrap page">
  <PageIntro
    title="System design topics"
    lead="Every topic from the primer, in the app. Follow the list or jump between sections."
  />

  <Split>
    {#snippet major()}
      <Panel label={section?.title ?? 'Topic'}>
        <PanelSection grow>
          <p class="progress">{position} of {TOPIC_LINKS.length} topics</p>
          <article id={section?.id}>
            <ContentNodes nodes={section?.nodes ?? []} />
          </article>
        </PanelSection>
        <PanelSection>
          <nav class="pager" aria-label="Topic navigation">
            {#if links.previous}
              <a href={hrefForParam('topics', 'section', links.previous.id)}>
                Previous: {links.previous.title}
              </a>
            {/if}
            {#if links.next}
              <a href={hrefForParam('topics', 'section', links.next.id)}>
                Next: {links.next.title}
              </a>
            {/if}
          </nav>
        </PanelSection>
      </Panel>
    {/snippet}
    {#snippet minor()}
      <TopicIllustration
        title={section?.title ?? 'Topic'}
        options={destinations}
        active={picked}
        onpick={(id) => (picked = id)}
      />
      <Panel label="Interview approach">
        <PanelSection grow>
          <ContentNodes nodes={APPROACH} />
        </PanelSection>
      </Panel>
      <Panel label="All topics">
        <PanelSection grow>
          <nav class="toc" aria-label="All topics">
            {#each TOPIC_LINKS as link (link.id)}
              <a
                href={hrefForParam('topics', 'section', link.id)}
                aria-current={link.id === section?.id ? 'page' : undefined}
              >
                {link.title}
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

  .progress {
    margin: 0 0 var(--space-4);
    color: var(--color-muted);
    font-size: 14px;
  }

  .pager,
  .toc {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .pager {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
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
