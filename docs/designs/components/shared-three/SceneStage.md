# SceneStage

Source: `src/shared/three/SceneStage.svelte`

## Purpose

A fixed ratio stage that shows a 3D scene with HTML labels on top. It shows the SVG fallback while the scene loads, if loading fails, and when WebGL is unavailable.

Used by: [SimulatorPanel](../lesson/SimulatorPanel.md), [RequestMap](../map/RequestMap.md).  
Uses: [ThreeCanvas](ThreeCanvas.md).

## Anatomy

```text
scroller (stage colour, authored-width stage centred when overflowing)
└── stage (fixed aspect ratio from `stage`)
    ├── picture  role="img"   SVG fallback or WebGL canvas
    └── overlay               HTML placed above the picture
```

The canvas and the scene are loaded together with dynamic imports, so three.js is not part of the first download.

## Props

| Prop         | Type                                                | Default  | Meaning                                                              |
| ------------ | --------------------------------------------------- | -------- | -------------------------------------------------------------------- |
| `stage`      | `Stage`                                             | required | Size of the flat drawing, which fixes the aspect ratio.              |
| `label`      | `string`                                            | required | Text alternative of the picture.                                     |
| `loadScene`  | `() => Promise<{ default: Component<SceneProps> }>` | required | Dynamic import of the Threlte scene.                                 |
| `sceneProps` | `SceneProps`                                        | required | Props passed to the scene. Changes flow through while it is mounted. |
| `fallback`   | `Snippet`                                           | required | The SVG version of the scene.                                        |
| `overlay`    | `Snippet`                                           | optional | Labels and controls drawn over either version.                       |

## States

| State          | What is shown |
| -------------- | ------------- |
| No WebGL 2     | Fallback.     |
| Loading        | Fallback.     |
| Loading failed | Fallback.     |
| Ready          | Canvas.       |

## Accessibility

- The picture is one image with a name. The overlay is outside it, so buttons in the overlay stay reachable.
- Anything the picture says must also be available as text on the page.

## Tests

The fallback path runs in the map and lesson page tests. The WebGL path has no automated test in jsdom; check it in a browser.
