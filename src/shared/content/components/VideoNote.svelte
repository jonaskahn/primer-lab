<!--
@component
A privacy-friendly video note: nothing loads from YouTube until the learner clicks play.
-->
<script lang="ts">
  interface Props {
    id: string;
    title: string;
    note: string;
  }

  let { id, title, note }: Props = $props();
  let playing = $state(false);
</script>

<div class="video">
  <p class="note">{note}</p>
  {#if playing}
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`}
      {title}
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
    <p class="hint">This player opens YouTube when you press play.</p>
  {:else}
    <button type="button" onclick={() => (playing = true)}>Play video: {title}</button>
    <p class="hint">Opens YouTube when played. No video loads before you choose.</p>
  {/if}
</div>

<style>
  .video {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin: 0 0 var(--space-5);
    padding: var(--space-4);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-s);
    background: var(--color-stage);
  }

  .note {
    margin: 0;
  }

  button {
    min-height: 44px;
    padding: 0 var(--space-4);
    border: 1px solid var(--color-ink);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .hint {
    margin: 0;
    color: var(--color-muted);
    font-size: 14px;
  }

  iframe {
    width: 100%;
    aspect-ratio: 16 / 9;
    border: 0;
  }
</style>
