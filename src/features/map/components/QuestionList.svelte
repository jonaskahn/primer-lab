<!--
@component
The solved interview questions. Pastebin opens the lab; the others open the primer.
-->
<script lang="ts">
  import LinkRows from '$shared/ui/LinkRows.svelte';
  import { QUESTION_COLUMNS } from '../model/catalogue';
</script>

<section aria-labelledby="questions-title">
  <h2 id="questions-title" class="section-title">Interview questions with solutions</h2>
  <div class="columns">
    {#each QUESTION_COLUMNS as links, index (index)}
      <LinkRows {links} />
    {/each}
  </div>
</section>

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }

  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    align-items: start;
    column-gap: var(--space-5);
  }
</style>
