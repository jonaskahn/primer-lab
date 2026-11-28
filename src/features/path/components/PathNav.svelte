<!--
@component
Prev and Next controls at the foot of a lesson, spanning chapter boundaries.
-->
<script lang="ts">
  import type { LessonRef } from '$shared/state/progress';

  interface Props {
    previous: LessonRef | null;
    next: LessonRef | null;
  }

  let { previous, next }: Props = $props();
</script>

<nav class="pager" aria-label="Lesson navigation">
  {#if previous}<a href={previous.href}>Previous: {previous.title}</a>{/if}
  {#if next}<a href={next.href}>Next: {next.title}</a>{/if}
</nav>

<style>
  .pager {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    justify-content: space-between;
  }

  a {
    min-height: 44px;
    color: var(--color-ink);
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }
</style>
