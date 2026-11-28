<!--
@component
Topbar navigation: grouped dropdowns, search and the theme switch.
-->
<script lang="ts">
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
    id: PageId;
  }

  const groups: { label: string; items: Item[] }[] = [
    {
      label: 'Learn',
      items: [
        { label: 'Learning map', id: 'map' },
        { label: 'System design topics', id: 'topics' },
        { label: 'Load balancer lesson', id: 'lesson' },
      ],
    },
    {
      label: 'Practice',
      items: [
        { label: 'Pastebin exercise', id: 'lab' },
        { label: 'Interview questions', id: 'questions' },
        { label: 'Object-oriented design', id: 'ood' },
      ],
    },
    {
      label: 'Review',
      items: [
        { label: 'Flashcards', id: 'review' },
        { label: 'Appendix', id: 'appendix' },
      ],
    },
  ];

  function isCurrent(ids: PageId[]): boolean {
    return ids.some((id) => id === current);
  }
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
        <NavDropdown label={group.label} current={isCurrent(group.items.map((item) => item.id))}>
          {#each group.items as item (item.id)}
            <a
              href={hrefFor(item.id)}
              aria-current={item.id === current ? 'page' : undefined}
              onclick={() => (menuOpen = false)}
            >
              {item.label}
            </a>
          {/each}
        </NavDropdown>
      {/each}
    </nav>
    <div class="actions">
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

  .menu-toggle {
    display: none;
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
