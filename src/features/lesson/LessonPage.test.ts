import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LessonPage from './LessonPage.svelte';
import { LoadBalancerSimulation } from './model/loadBalancer';
import { SimulatorController } from './state/simulator.svelte';

describe('LessonPage', () => {
  it('takes server B down and restores it', async () => {
    const { container } = render(LessonPage);
    await userEvent.click(screen.getByRole('button', { name: 'Take server B down' }));
    expect(screen.getByText('Down')).toBeInTheDocument();
    expect(container.querySelector('[data-block="server-B"]')).toHaveClass('down');

    await userEvent.click(screen.getByRole('button', { name: 'Restore server B' }));
    expect(screen.queryByText('Down')).not.toBeInTheDocument();
  });

  it('checks the quiz answer', async () => {
    render(LessonPage);
    await userEvent.click(screen.getByRole('button', { name: 'Layer 4' }));
    expect(screen.getByText(/Try again/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Layer 7' }));
    expect(screen.getByText(/Correct/)).toBeInTheDocument();
  });

  it('switches notes', async () => {
    render(LessonPage);
    await userEvent.click(screen.getByRole('button', { name: 'Risks' }));
    expect(screen.getByText(/becomes the bottleneck/)).toBeInTheDocument();
  });
});

describe('SimulatorController', () => {
  it('advances only while traffic is running', () => {
    const controller = new SimulatorController(new LoadBalancerSimulation());
    controller.running = false;
    controller.tick(0.1);
    expect(controller.snapshot.requests).toHaveLength(0);

    controller.running = true;
    for (let frame = 0; frame < 10; frame += 1) controller.tick(0.1);
    expect(controller.snapshot.requests.length).toBeGreaterThan(0);
  });

  it('limits how far one frame can jump', () => {
    const controller = new SimulatorController(new LoadBalancerSimulation());
    controller.running = true;
    controller.tick(60);
    expect(controller.snapshot.served).toBe(0);
  });

  it('stops its frame loop', () => {
    const controller = new SimulatorController(new LoadBalancerSimulation());
    expect(() => controller.start()()).not.toThrow();
  });
});
