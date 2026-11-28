<!--
@component
Topbar navigation: grouped dropdowns, the current lesson, search and the theme switch.
-->
<script lang="ts">
  import { PATH } from '$shared/content/path/content';
  import { progress } from '$shared/state/progress.svelte';
  import { resumeLesson } from '$shared/state/progress';
  import { LESSONS } from '$shared/content/path/content';
  import NavDropdown from './NavDropdown.svelte';
  import SearchDialog from './SearchDialog.svelte';
  import { hrefFor, type PageId, type RouteId } from '$shared/router/route';
  import type { Theme } from '$shared/theme/theme.svelte';
  import BrandMark from './BrandMark.svelte';

  interface Props {
    current: RouteId;
    themeName: Theme;
    ontoggletheme: () => void;
  }

  let { current, themeName, ontoggletheme }: Props = $props();

  let searchOpen = $state(false);
  let menuOpen = $state(false);

  interface Item {
    label: string;
    href: string;
    id: PageId;
  }

  const groups: { label: string; items: Item[] }[] = [
    {
      label: 'Learn',
      items: [
        { label: 'Learning path', href: '#/path', id: 'path' },
        ...PATH.chapters.slice(0, 5).map((chapter) => ({
          label: chapter.title,
          href: chapter.lessons[0]?.href ?? '#/path',
          id: 'learn' as PageId,
        })),
      ],
    },
    {
      label: 'Practice',
      items: [
        { label: 'Interview questions', href: '#/practice/pastebin', id: 'practice' },
        { label: 'Pastebin exercise', href: hrefFor('lab'), id: 'lab' },
        { label: 'Object design', href: '#/object/hash_table', id: 'object' },
      ],
    },
    {
      label: 'Review',
      items: [
        { label: 'Flashcards', href: hrefFor('review'), id: 'review' },
        { label: 'Glossary', href: hrefFor('glossary'), id: 'glossary' },
        { label: 'Reference', href: '#/reference/powers-of-two-table', id: 'reference' },
      ],
    },
  ];

  const next = $derived(resumeLesson(progress.state, LESSONS));
</script>

<header>
  <div class="wrap row">
    <BrandMark />
    <button
      type="button"
      class="menu-toggle"
      aria-expanded={menuOpen}
      onclick={() => (menuOpen = !menuOpen)}
    >
      Menu
    </button>
    <nav aria-label="Main" class:open={menuOpen}>
      {#each groups as group (group.label)}
        <NavDropdown
          label={group.label}
          current={group.items.some(
            (item) => item.id === current || (current === 'learn' && item.id === 'learn'),
          )}
        >
          {#each group.items as item (item.label)}
            <a href={item.href} onclick={() => (menuOpen = false)}>{item.label}</a>
          {/each}
        </NavDropdown>
      {/each}
    </nav>
    <div class="actions">
      {#if next}<a class="continue" href={next.href}>Continue: {next.title}</a>{/if}
      <button type="button" class="action" onclick={() => (searchOpen = true)}>Search</button>
      <button type="button" class="action" onclick={ontoggletheme}>
        {themeName === 'night' ? 'Use paper theme' : 'Use night theme'}
      </button>
    </div>
  </div>
</header>

<SearchDialog open={searchOpen} onclose={() => (searchOpen = false)} />

<style>
  header {
    border-bottom: 1px solid var(--color-line);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    min-height: 72px;
    padding: var(--space-2) 0;
  }

  nav {
    display: flex;
    flex: 1;
    gap: var(--space-3);
  }

  .actions {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-left: auto;
  }

  .action,
  .menu-toggle {
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--color-ink);
    font: 500 15px var(--font-sans);
    cursor: pointer;
  }

  .continue {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: var(--color-ink);
    font-size: 14px;
  }

  .menu-toggle {
    display: none;
  }

  @media (max-width: 1100px) {
    .continue {
      display: none;
    }
  }

  @media (max-width: 900px) {
    .row {
      flex-wrap: wrap;
    }

    .menu-toggle {
      display: inline-flex;
      align-items: center;
    }

    nav {
      display: none;
      flex-basis: 100%;
      flex-wrap: wrap;
      gap: var(--space-2);
    }

    nav.open {
      display: flex;
    }

    .actions {
      margin-left: auto;
    }
  }
</style>
