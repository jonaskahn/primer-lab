import { describe, expect, it } from 'vitest';
import { toStage } from '$shared/three/isometric';
import { QUESTION_COLUMNS, TOPIC_GROUPS } from './catalogue';
import { FLOWS, flowPositions, labelPoint, MAP_STAGE, mapBlocks, mapWires } from './geometry';
import { MAP_NODES } from './nodes';

describe('map geometry', () => {
  it('marks only the selected block as active', () => {
    const active = mapBlocks('db').filter((block) => block.tone === 'active');
    expect(active.map((block) => block.id)).toEqual(['db']);
  });

  it('draws each wire between two block centres', () => {
    const [first] = mapWires();
    const start = first?.[0];
    expect(start).toBeDefined();
    const point = toStage(MAP_STAGE, start ?? [0, 0, 0]);
    expect(point.x).toBeCloseTo(MAP_NODES.client.ground.x);
    expect(point.y).toBeCloseTo(MAP_NODES.client.ground.y - MAP_NODES.client.height / 2);
  });

  it('starts packets at the client and keeps them moving', () => {
    const atStart = flowPositions(0);
    expect(atStart).toHaveLength(FLOWS.length);
    expect(flowPositions(1.6)[0]).not.toEqual(atStart[0]);
  });

  it('keeps every label inside the stage', () => {
    for (const node of Object.values(MAP_NODES)) {
      const point = labelPoint(node.id);
      expect(point.x).toBeGreaterThan(0);
      expect(point.x).toBeLessThan(MAP_STAGE.width);
      expect(point.y).toBeGreaterThan(22);
    }
  });
});

describe('catalogue', () => {
  it('lists the 15 topics and 8 questions that the map page promises', () => {
    expect(TOPIC_GROUPS.flatMap((group) => group.links)).toHaveLength(15);
    expect(QUESTION_COLUMNS.flat()).toHaveLength(8);
  });
});
