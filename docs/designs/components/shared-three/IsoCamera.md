# IsoCamera

Source: `src/shared/three/IsoCamera.svelte`

## Purpose

The fixed orthographic camera that matches `isometric.ts`. One world unit is 100 stage pixels.

Used by: [ThreeCanvas](ThreeCanvas.md).

## Anatomy

An orthographic camera 20 units along `CAMERA_DIRECTION`, looking at the origin. Its frustum is the stage size divided by 100.

## Props

| Prop    | Type    | Default  | Meaning                   |
| ------- | ------- | -------- | ------------------------- |
| `stage` | `Stage` | required | Size of the flat drawing. |

## States

The camera never moves.

## Accessibility

None.

## Tests

`src/shared/three/camera.test.ts` checks that the camera projects points exactly like `toStage`. Keep this test green: labels and click targets depend on it.
