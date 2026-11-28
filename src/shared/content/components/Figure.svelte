<!--
@component
A source figure with its own credit line. The image stays an image: the course text beside it is
the teaching material, not the caption.
-->
<script lang="ts">
  interface Props {
    src: string;
    alt: string;
    caption: string;
    source: string;
  }

  let { src, alt, caption, source }: Props = $props();
</script>

<figure>
  <div class="scroller">
    <img {src} {alt} loading="lazy" />
  </div>
  {#if caption}<figcaption>{caption}</figcaption>{/if}
  {#if source}<p class="credit">Source: {source}</p>{/if}
</figure>

<style>
  figure {
    margin: 0 0 var(--space-5);
  }

  .scroller {
    overflow-x: auto;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-card);
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  figcaption,
  .credit {
    margin: var(--space-2) 0 0;
    color: var(--color-muted);
    font-size: 14px;
  }
</style>
