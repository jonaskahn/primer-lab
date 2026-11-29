import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import ContentNodes from './components/ContentNodes.svelte';
import InlineText from './components/InlineText.svelte';
import type { Inline, Node } from './model/nodes';

describe('InlineText', () => {
  it('opens external links in a new tab and keeps local links in the app', () => {
    const parts: Inline[] = [
      { type: 'link', text: 'External', href: 'https://example.com' },
      { type: 'link', text: 'Local', href: '#/topics' },
      { type: 'image', alt: 'Diagram', src: 'primer/x.png' },
    ];
    render(InlineText, { parts });
    expect(screen.getByRole('link', { name: 'External' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'Local' })).not.toHaveAttribute('target');
    expect(screen.getByRole('img', { name: 'Diagram' })).toBeInTheDocument();
  });

  it('keeps the space at a seam between a plain and a bold run', () => {
    const parts: Inline[] = [
      { type: 'text', text: 'Keep in mind that ' },
      { type: 'strong', text: 'everything' },
      { type: 'text', text: ' is a trade-off.' },
    ];
    const { container } = render(InlineText, { parts });
    expect(container.textContent).toBe('Keep in mind that everything is a trade-off.');
  });
});

describe('ContentNodes', () => {
  it('renders headings, lists, code and tables from generated nodes', () => {
    const nodes: Node[] = [
      { type: 'heading', level: 3, text: 'Cache', id: 'cache' },
      {
        type: 'list',
        depth: 0,
        items: [[{ type: 'text', text: 'Read aside' }], [{ type: 'text', text: 'Write through' }]],
      },
      { type: 'code', language: 'python', text: 'x = 1' },
      {
        type: 'table',
        rows: [[[{ type: 'text', text: 'Name' }]], [[{ type: 'text', text: 'Value' }]]],
      },
    ];
    render(ContentNodes, { nodes });
    expect(screen.getByRole('heading', { name: 'Cache' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('x = 1')).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Value' })).toBeInTheDocument();
  });
});
