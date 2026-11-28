<!--
@component
Shown for any address that is not a page of the app.
-->
<script lang="ts">
  import PageIntro from '$shared/layout/PageIntro.svelte';
  import { hrefFor } from '$shared/router/route';
  import Button from '$shared/ui/Button.svelte';
</script>

<div class="wrap page">
  <PageIntro title="Page not found" lead="This address does not match any part of the course.">
    {#snippet actions()}
      <Button variant="primary" href={hrefFor('map')}>Open the learning map</Button>
    {/snippet}
  </PageIntro>
</div>

<style>
  .page {
    padding: var(--space-9) 0;
  }
</style>
