<!--
@component
Every course topic in four open columns.
-->
<script lang="ts">
  import LinkRows from '$shared/ui/LinkRows.svelte';
  import { TOPIC_GROUPS } from '../model/catalogue';
</script>

<section aria-labelledby="topics-title">
  <h2 id="topics-title" class="section-title">Topics in the course</h2>
  <div class="columns">
    {#each TOPIC_GROUPS as group (group.title)}
      <div class="column">
        <h3>{group.title}</h3>
        <LinkRows links={group.links} />
      </div>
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
    gap: var(--space-5);
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  h3 {
    font-size: 20px;
  }
</style>
