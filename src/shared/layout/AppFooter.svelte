<!--
@component
The single credit line required by the content licence, with an optional note about a page.
-->
<script lang="ts">
  import { LICENSE_URL, PRIMER_URL } from '$shared/content/primer';

  interface Props {
    note?: string;
  }

  let { note }: Props = $props();
</script>

<footer>
  <div class="wrap line">
    Content adapted from <a href={PRIMER_URL}>The System Design Primer</a> by Donne Martin,
    <a href={LICENSE_URL}>CC BY 4.0</a>.
    {#if note}<span>{note}</span>{/if}
  </div>
</footer>

<style>
  footer {
    border-top: 1px solid var(--color-line);
  }

  .line {
    padding: var(--space-5) 0 var(--space-6);
    color: var(--color-muted);
    font-size: 14px;
  }
</style>
