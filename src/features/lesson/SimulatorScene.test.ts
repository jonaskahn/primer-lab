/**
 * Renders the simulator scene without a GPU, to check what ends up in the scene graph.
 */
import { render } from '@threlte/test';
import { describe, expect, it } from 'vitest';
import SimulatorScene from './components/SimulatorScene.svelte';

describe('SimulatorScene', () => {
  it('draws one packet per request and a frame for a failed server', () => {
    const { scene } = render(SimulatorScene, {
      requests: [
        { id: 1, client: 0, progress: 0.2, server: null },
        { id: 2, client: 1, progress: 0.8, server: 2 },
      ],
      down: [1],
    });
    expect(scene.getObjectsByProperty('name', 'packet')).toHaveLength(2);
    expect(scene.getObjectByName('server-B')?.children[0]?.type).toBe('LineSegments');
    expect(scene.getObjectByName('server-A')?.children[0]?.type).toBe('Mesh');
  });
});
