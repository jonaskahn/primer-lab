import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import MapPage from './MapPage.svelte';

describe('MapPage', () => {
  it('explains the block that is selected on the map', async () => {
    const { container } = render(MapPage);
    expect(screen.getByRole('heading', { name: 'Load balancer' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Cache' }));
    expect(screen.getByRole('heading', { name: 'Cache' })).toBeInTheDocument();
    expect(container.querySelector('[data-block="cache"]')).toHaveClass('active');
  });

  it('selects a block when its shape is clicked', async () => {
    const { container } = render(MapPage);
    const face = container.querySelector('[data-hit="queue"] polygon');
    await userEvent.click(face as Element);
    expect(screen.getByRole('heading', { name: 'Message queue' })).toBeInTheDocument();
  });

  it('changes the advice with the timeline', async () => {
    render(MapPage);
    await userEvent.click(screen.getByRole('button', { name: 'Long' }));
    expect(screen.getByText(/solve most of the questions/)).toBeInTheDocument();
  });

  it('pauses and resumes motion', async () => {
    render(MapPage);
    await userEvent.click(screen.getByRole('button', { name: 'Pause motion' }));
    expect(screen.getByRole('button', { name: 'Play motion' })).toBeInTheDocument();
  });
});
