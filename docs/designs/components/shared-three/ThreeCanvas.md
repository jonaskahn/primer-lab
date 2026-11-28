# ThreeCanvas

Source: `src/shared/three/ThreeCanvas.svelte`

## Purpose

The WebGL canvas with the shared camera. This file and the scenes load lazily, so three.js stays out of the first download.

Used by: [SceneStage](SceneStage.md), through a dynamic import.  
Uses: [IsoCamera](IsoCamera.md).

## Anatomy

A Threlte `<Canvas>` that holds `IsoCamera` and the given scene. Tone mapping is off, so the canvas shows token colours exactly.

## Props

| Prop         | Type                    | Default  | Meaning                  |
| ------------ | ----------------------- | -------- | ------------------------ |
| `stage`      | `Stage`                 | required | Size used by the camera. |
| `scene`      | `Component<SceneProps>` | required | The scene component.     |
| `sceneProps` | `SceneProps`            | required | Props for the scene.     |

## States

Mounted only after `SceneStage` has loaded it.

## Accessibility

Has no semantics of its own; `SceneStage` names the picture.

## Tests

No unit test: it needs a real WebGL context.
