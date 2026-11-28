/**
 * Renders the map scene without a GPU, to check what ends up in the scene graph.
 */
import { render } from '@threlte/test';
import { Mesh, type MeshBasicMaterial } from 'three';
import { describe, expect, it } from 'vitest';
import RequestMapScene from './components/RequestMapScene.svelte';

describe('RequestMapScene', () => {
  const props = { selected: 'lb' as const, moving: true };
  const packetsOf = (scene: ReturnType<typeof render>['scene']) =>
    scene.getObjectsByProperty('name', 'packet').map((packet) => packet.position.toArray());

  it('builds a block per node, the wires and the packets', () => {
    const { scene } = render(RequestMapScene, props);
    expect(scene.getObjectByName('db')).toBeDefined();
    expect(scene.getObjectsByProperty('name', 'wire')).toHaveLength(8);
    expect(packetsOf(scene)).toHaveLength(3);
  });

  it('shades blocks with vertex colours', () => {
    const { scene } = render(RequestMapScene, props);
    const mesh = scene.getObjectByName('db')?.children[0] as Mesh;
    expect(mesh).toBeInstanceOf(Mesh);
    expect((mesh.material as MeshBasicMaterial).vertexColors).toBe(true);
    expect(mesh.geometry.getAttribute('color')).toBeDefined();
  });

  it('moves packets only while motion is on', async () => {
    const { scene, advance, rerender } = render(RequestMapScene, props);
    const start = packetsOf(scene);
    advance({ count: 30, delta: 33 });
    await rerender({});
    const moved = packetsOf(scene);
    expect(moved).not.toEqual(start);

    await rerender({ moving: false });
    advance({ count: 30, delta: 33 });
    expect(packetsOf(scene)).toEqual(moved);
  });
});
