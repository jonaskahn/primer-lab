/**
 * Renders the camera without a GPU, to check that it agrees with the projection used by the
 * labels and the SVG fallback.
 */
import { render } from '@threlte/test';
import { Vector3, type OrthographicCamera } from 'three';
import { describe, expect, it } from 'vitest';
import IsoCamera from './IsoCamera.svelte';
import { toStage, type Vec3 } from './isometric';

const STAGE = { width: 880, height: 520 };

describe('IsoCamera', () => {
  it('projects world positions exactly like toStage', () => {
    const { camera, advance } = render(IsoCamera, { stage: STAGE });
    advance();
    const view = camera.current as OrthographicCamera;
    view.updateMatrixWorld();

    const samples: Vec3[] = [
      [0, 0, 0],
      [1.5, 0.4, -0.7],
      [-2, 1, 1.2],
    ];
    for (const sample of samples) {
      const projected = new Vector3(...sample).project(view);
      const expected = toStage(STAGE, sample);
      expect(((projected.x + 1) / 2) * STAGE.width).toBeCloseTo(expected.x, 3);
      expect(((1 - projected.y) / 2) * STAGE.height).toBeCloseTo(expected.y, 3);
    }
  });
});
