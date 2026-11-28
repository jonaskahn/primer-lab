<!--
@component
Reads one step of an interview solution, one class of an object design or one reference section.
-->
<script lang="ts">
  import questions from '$shared/content/data/questions.json';
  import objects from '$shared/content/data/ood.json';
  import references from '$shared/content/data/appendix.json';
  import ContentNodes from '$shared/content/components/ContentNodes.svelte';
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import Panel from '$shared/layout/Panel.svelte';
  import PanelSection from '$shared/layout/PanelSection.svelte';
  import Button from '$shared/ui/Button.svelte';
  import { router } from '$shared/router/router.svelte';
  import { subPath } from '$shared/router/route';
  import PathNav from './components/PathNav.svelte';
  import { LESSONS } from '$shared/content/path/content';
  import { nextLesson, previousLesson } from '$shared/state/progress';

  const parts = $derived(subPath(router.currentHash));
  const kind = $derived(router.current);
  const id = $derived(parts[0] ?? '');
  const lesson = $derived(LESSONS.find((item) => item.id === id));
  const previous = $derived(previousLesson(LESSONS, id));
  const next = $derived(nextLesson(LESSONS, id));
  const question = $derived(
    kind === 'practice' ? questions.find((item) => item.name === id) : null,
  );
  const object = $derived(kind === 'object' ? objects.find((item) => item.id === id) : null);
  const reference = $derived(
    kind === 'reference' ? references.find((item) => item.id === id) : null,
  );

  const questionSteps = $derived(question?.sections ?? []);
  const step = $derived(questionSteps.find((item) => item.id === parts[1]) ?? questionSteps[0]);
  const referenceBlocks = $derived(reference ? [reference] : []);
  const referenceSection = $derived(referenceBlocks[0]);

  const objectClasses = $derived(object ? splitCode(object.code) : []);
  const objectPart = $derived(
    objectClasses.find((item) => item.id === parts[1]) ?? objectClasses[0],
  );

  function splitCode(code: string) {
    const lines = code.split('\n');
    const heads = lines
      .map((line, index) => ({ line, index }))
      .filter(({ line }) => /^class\s+\w+/.test(line));
    if (heads.length === 0) return [{ id: 'code', title: 'Source code', code }];
    return heads.map((head, index) => ({
      id: head.line.match(/class\s+(\w+)/)?.[1]?.toLowerCase() ?? `part-${index}`,
      title: head.line.trim().replace(/:$/, ''),
      code: lines.slice(head.index, heads[index + 1]?.index ?? lines.length).join('\n'),
    }));
  }
</script>

<div class="wrap page">
  {#if step}
    <PageIntro title={step.title} lead={lesson?.title ?? ''} />
    <Panel label={step.title}>
      <PanelSection grow><ContentNodes nodes={step.nodes as never} /></PanelSection>
    </Panel>
    <nav class="steps" aria-label="Solution steps">
      {#each questionSteps as item (item.id)}
        <a
          href={`#/practice/${id}/${item.id}`}
          aria-current={item.id === step.id ? 'step' : undefined}
        >
          {item.title}
        </a>
      {/each}
    </nav>
  {:else if objectPart}
    <PageIntro title={objectPart.title} lead={object?.title ?? ''} />
    <Panel label={objectPart.title}>
      <PanelSection grow>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <pre tabindex="0" role="region" aria-label="Python source code"><code
            >{objectPart.code}</code
          ></pre>
      </PanelSection>
    </Panel>
    <nav class="steps" aria-label="Code sections">
      {#each objectClasses as item (item.id)}
        <a
          href={`#/object/${id}/${item.id}`}
          aria-current={item.id === objectPart.id ? 'step' : undefined}
        >
          {item.title}
        </a>
      {/each}
    </nav>
  {:else if referenceSection}
    <PageIntro title={referenceSection.title} lead="Reference from the primer" />
    <Panel label={referenceSection.title}>
      <PanelSection grow><ContentNodes nodes={referenceSection.nodes as never} /></PanelSection>
    </Panel>
  {:else}
    <PageIntro title="Not found" lead="Choose a lesson from the learning path." />
    <Button href="#/path" variant="primary">Open learning path</Button>
  {/if}
  <PathNav {previous} {next} />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    padding: var(--space-7) 0 var(--space-8);
  }

  .steps {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .steps a {
    min-height: 44px;
    color: var(--color-ink);
  }

  .steps a[aria-current='step'] {
    font-weight: 500;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }

  pre {
    overflow-x: auto;
    padding: var(--space-4);
    border-radius: var(--radius-s);
    background: var(--color-stage);
    font-size: 13px;
  }
</style>
