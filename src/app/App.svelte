<!--
@component
The application shell: skip button, header, the current page and the footer. On every page
change it updates the document title, scrolls to the top and focuses the main region. The
skip control is a button, because the hash router would read a "#main" link as a route.
-->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import AppFooter from '$shared/layout/AppFooter.svelte';
  import AppHeader from '$shared/layout/AppHeader.svelte';
  import { titleFor } from '$shared/router/route';
  import { router } from '$shared/router/router.svelte';
  import { theme } from '$shared/theme/theme.svelte';
  import { PAGES } from './pages';

  let main: HTMLElement | undefined = $state();
  let shown: string | undefined;

  const page = $derived(PAGES[router.current]);

  onMount(() => router.start());

  $effect(() => {
    const route = router.current;
    document.title = titleFor(route);
    const changed = shown !== undefined && shown !== route;
    shown = route;
    if (changed) void tick().then(focusMain);
  });

  function focusMain() {
    document.documentElement.scrollTop = 0;
    main?.focus({ preventScroll: true });
  }
</script>

<button type="button" class="skip" onclick={focusMain}>Skip to content</button>
<AppHeader
  current={router.current}
  themeName={theme.current}
  ontoggletheme={() => theme.toggle()}
/>
<main bind:this={main} tabindex="-1">
  {#key router.current}
    <page.component />
  {/key}
</main>
<AppFooter note={page.note} />

<style>
  .skip {
    position: absolute;
    top: var(--space-2);
    left: var(--space-2);
    z-index: 10;
    min-height: 44px;
    padding: 0 var(--space-4);
    border: 1px solid var(--color-ink);
    border-radius: var(--radius-s);
    background: var(--color-card);
    color: var(--color-ink);
    font: 500 16px var(--font-sans);
    transform: translateY(-200%);
  }

  .skip:focus-visible {
    transform: none;
  }

  main:focus {
    outline: none;
  }
</style>
