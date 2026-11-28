import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LabPage from './LabPage.svelte';

describe('LabPage', () => {
  it('reaches a working design by following the suggestions, then resets', async () => {
    render(LabPage);
    expect(screen.getByText('Over the limit: web servers and SQL primary.')).toBeInTheDocument();

    for (let step = 0; step < 3; step += 1) {
      await userEvent.click(screen.getByRole('button', { name: 'Add suggested part' }));
    }
    expect(screen.getByText('Every part is within its limit.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Reset the board' }));
    expect(screen.getByRole('switch', { name: 'Memory cache' })).not.toBeChecked();
  });

  it('shows the trade-off of the part just changed', async () => {
    render(LabPage);
    await userEvent.click(screen.getByRole('switch', { name: 'Memory cache' }));
    expect(screen.getByText(/Keeping it fresh is hard/)).toBeInTheDocument();
  });

  it('recalculates for lower traffic', async () => {
    render(LabPage);
    await userEvent.click(screen.getByRole('button', { name: 'Average' }));
    expect(screen.getByText('40 reads and 4 writes a second')).toBeInTheDocument();
    expect(screen.getByText('Every part is within its limit.')).toBeInTheDocument();
  });

  it('walks through the interview steps', async () => {
    render(LabPage);
    await userEvent.click(screen.getByRole('button', { name: 'Core' }));
    expect(screen.getByText(/Base 62/)).toBeInTheDocument();
  });
});
