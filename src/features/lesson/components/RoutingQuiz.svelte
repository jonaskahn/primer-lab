<!--
@component
One question that checks the difference between layer 4 and layer 7 routing.
-->
<script lang="ts">
  import Button from '$shared/ui/Button.svelte';
  import { QUIZ } from '../model/content';

  let answer = $state<number | null>(null);
  const feedback = $derived(
    QUIZ.options.find((option) => option.value === answer)?.feedback ?? QUIZ.prompt,
  );
</script>

<p>{QUIZ.question}</p>
<div class="options">
  {#each QUIZ.options as option (option.value)}
    <Button pressed={answer === option.value} onclick={() => (answer = option.value)}>
      {option.label}
    </Button>
  {/each}
</div>
<p class="feedback" aria-live="polite">{feedback}</p>

<style>
  .options {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  .feedback {
    min-height: 52px;
  }
</style>
