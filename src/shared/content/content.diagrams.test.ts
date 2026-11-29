import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import FlowDiagram from './components/FlowDiagram.svelte';
import { SOLUTION_DIAGRAMS, findDiagram } from './model/diagrams';

describe('solution diagrams', () => {
  it('covers the basic and scaled images of all eight solutions', () => {
    expect(SOLUTION_DIAGRAMS).toHaveLength(16);
    for (const item of [
      'pastebin_basic',
      'pastebin',
      'twitter_basic',
      'twitter',
      'web_crawler_basic',
      'web_crawler',
      'mint_basic',
      'mint',
      'social_graph_basic',
      'social_graph',
      'query_cache_basic',
      'query_cache',
      'sales_rank_basic',
      'sales_rank',
      'scaling_aws_basic',
      'scaling_aws',
    ]) {
      expect(findDiagram(`primer/${item}.png`), item).toBeDefined();
    }
  });

  it('resolves the scaling AWS image aliases to authored diagrams', () => {
    expect(findDiagram('primer/scaling_aws_1.png')?.id).toBe('scaling_aws_basic');
    expect(findDiagram('primer/scaling_aws_6.png')?.id).toBe('scaling_aws');
  });

  it('has valid edges and exactly one focal node per diagram', () => {
    for (const spec of SOLUTION_DIAGRAMS) {
      const ids = new Set(spec.nodes.map((node) => node.id));
      expect(
        spec.nodes.filter((node) => node.focal),
        spec.id,
      ).toHaveLength(1);
      for (const edge of spec.edges) {
        expect(ids.has(edge.from), `${spec.id}: ${edge.from}`).toBe(true);
        expect(ids.has(edge.to), `${spec.id}: ${edge.to}`).toBe(true);
      }
    }
  });
});

describe('FlowDiagram', () => {
  it('names the diagram and lets a learner pause motion', () => {
    const spec = SOLUTION_DIAGRAMS.find((item) => item.id === 'pastebin_basic');
    expect(spec).toBeDefined();
    if (!spec) return;
    render(FlowDiagram, { spec });
    expect(screen.getByRole('img', { name: spec.title })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pause motion' })).toBeInTheDocument();
    expect(screen.getAllByText(spec.nodes[0]?.label ?? 'Client').length).toBeGreaterThan(0);
  });
});
