<!--
@component
Reads all eight worked system design solutions, one interview step at a time.
-->
<script lang="ts">
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Split from '$shared/layout/Split.svelte';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import { hrefForParam } from '$shared/router/route';
  import { router } from '$shared/router/router.svelte';
  import { findQuestion, QUESTIONS, questionHref } from './model/content';

  const question = $derived(findQuestion(router.query.get('name')));
  const index = $derived(QUESTIONS.findIndex((item) => item.name === question?.name));
  const previous = $derived(index > 0 ? QUESTIONS[index - 1] : undefined);
  const next = $derived(
    index >= 0 && index < QUESTIONS.length - 1 ? QUESTIONS[index + 1] : undefined,
  );
</script>

<div class="wrap page">
  <PageIntro
    title="Interview questions with solutions"
    lead="Eight designs, worked through in four steps. Choose a question and read the whole discussion."
  />

  <Split>
    {#snippet major()}
      {#if question}
        <Panel label={question.title}>
          <PanelSection grow>
            {#each question.sections as section (section.id)}
              <section aria-labelledby={section.id}>
                {#if section.title}<h2 id={section.id} class="section-title">
                    {section.title}
                  </h2>{/if}
                <ContentNodes nodes={section.nodes} />
              </section>
            {/each}
          </PanelSection>
          <PanelSection>
            <nav class="pager" aria-label="Question navigation">
              {#if previous}<a href={questionHref(previous.name)}>
                  Previous: {previous.title}
                </a>{/if}
              {#if next}<a href={questionHref(next.name)}>Next: {next.title}</a>{/if}
            </nav>
          </PanelSection>
        </Panel>
      {/if}
    {/snippet}
    {#snippet minor()}
      <Panel label="Questions">
        <PanelSection grow>
          <nav class="list" aria-label="All questions">
            {#each QUESTIONS as item (item.name)}
              <a
                href={hrefForParam('questions', 'name', item.name)}
                aria-current={item.name === question?.name ? 'page' : undefined}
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

  section + section {
    margin-top: var(--space-7);
  }

  .pager,
  .list {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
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
