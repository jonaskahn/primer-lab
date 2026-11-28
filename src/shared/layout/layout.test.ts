import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import AppFooter from './AppFooter.svelte';
import AppHeader from './AppHeader.svelte';

describe('AppHeader', () => {
  it('marks the current page and names the other theme', async () => {
    render(AppHeader, { current: 'lab', themeName: 'night', ontoggletheme: vi.fn() });
    await userEvent.click(screen.getByRole('button', { name: /Practice/ }));
    expect(screen.getByRole('link', { name: 'Pastebin exercise' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('button', { name: 'Use paper theme' })).toBeInTheDocument();
  });
});

describe('AppFooter', () => {
  it('credits the source and shows the page note', () => {
    render(AppFooter, { note: 'Load limits are a simplified teaching model.' });
    expect(screen.getByRole('link', { name: 'CC BY 4.0' })).toBeInTheDocument();
    expect(screen.getByText(/simplified teaching model/)).toBeInTheDocument();
  });
});
