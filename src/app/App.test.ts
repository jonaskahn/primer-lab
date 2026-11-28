import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { tick } from 'svelte';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App.svelte';

async function visit(hash: string) {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  await tick();
}

const heading = () => screen.getByRole('heading', { level: 1 }).textContent?.trim();

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await visit('#/');
  });

  it.each([
    ['#/', 'System design course for engineering interviews'],
    ['#/lesson', 'Load balancer lesson'],
    ['#/lab', 'Pastebin system design exercise'],
    ['#/review', 'System design flashcards'],
    ['#/topics', 'System design topics'],
    ['#/questions', 'Interview questions with solutions'],
    ['#/ood', 'Object-oriented design'],
    ['#/appendix', 'Appendix'],
    ['#/missing', 'Page not found'],
  ])('shows the page for %s', async (hash, title) => {
    render(App);
    await visit(hash);
    expect(heading()).toBe(title);
  });

  it('moves focus to the main region and renames the tab on navigation', async () => {
    render(App);
    await visit('#/lab');
    await tick();
    expect(document.title).toBe('Pastebin exercise | Primer Lab');
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('offers a skip button and a theme switch', async () => {
    render(App);
    await userEvent.click(screen.getByRole('button', { name: 'Skip to content' }));
    expect(screen.getByRole('main')).toHaveFocus();

    await userEvent.click(screen.getByRole('button', { name: /^Use .* theme$/ }));
    expect(['paper', 'night']).toContain(document.documentElement.dataset.theme);
  });

  it('shows at most one primary button on every page', async () => {
    const { container } = render(App);
    for (const hash of ['#/', '#/lesson', '#/lab', '#/review', '#/missing']) {
      await visit(hash);
      expect(container.querySelectorAll('.primary')).toHaveLength(1);
    }
    for (const hash of ['#/topics', '#/questions', '#/ood', '#/appendix']) {
      await visit(hash);
      expect(container.querySelectorAll('.primary')).toHaveLength(0);
    }
  });
});
