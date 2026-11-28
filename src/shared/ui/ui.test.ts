import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button.svelte';
import Meter from './Meter.svelte';
import RangeSlider from './RangeSlider.svelte';
import SegmentedControl from './SegmentedControl.svelte';
import ToggleSwitch from './ToggleSwitch.svelte';

const text = (value: string) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

describe('Button', () => {
  it('renders a button that reports clicks', async () => {
    const onclick = vi.fn();
    render(Button, { children: text('Run traffic'), onclick });
    await userEvent.click(screen.getByRole('button', { name: 'Run traffic' }));
    expect(onclick).toHaveBeenCalledOnce();
  });

  it('renders a link when given an address', () => {
    render(Button, { children: text('Open lab'), href: '#/lab', variant: 'primary' });
    expect(screen.getByRole('link', { name: 'Open lab' })).toHaveAttribute('href', '#/lab');
  });
});

describe('SegmentedControl', () => {
  it('marks the selected option and reports a new choice', async () => {
    const onchange = vi.fn();
    render(SegmentedControl<string>, {
      label: 'Algorithm',
      options: [
        { value: 'a', label: 'First' },
        { value: 'b', label: 'Second' },
      ],
      value: 'a',
      onchange,
    });
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Second' }));
    expect(onchange).toHaveBeenCalledWith('b');
  });
});

describe('ToggleSwitch', () => {
  it('asks for the opposite state', async () => {
    const onchange = vi.fn();
    render(ToggleSwitch, { label: 'Memory cache', checked: true, onchange });
    await userEvent.click(screen.getByRole('switch', { name: 'Memory cache' }));
    expect(onchange).toHaveBeenCalledWith(false);
  });
});

describe('RangeSlider', () => {
  it('describes its value', () => {
    render(RangeSlider, {
      label: 'Requests',
      min: 1,
      max: 8,
      value: 4,
      valueText: '4 a second',
      onchange: vi.fn(),
    });
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '4 a second');
  });
});

describe('Meter', () => {
  it('keeps the bar inside its track', () => {
    const { container } = render(Meter, { value: 3 });
    expect(container.querySelector('.fill')).toHaveStyle({ width: '100%' });
  });
});
