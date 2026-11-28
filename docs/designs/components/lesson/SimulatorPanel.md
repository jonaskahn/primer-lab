# SimulatorPanel

Source: `src/features/lesson/components/SimulatorPanel.svelte`

## Purpose

The simulator: algorithm and traffic controls, the live scene and the counters.

Used by: [LessonPage](../../pages/LessonPage.md).  
Uses: [SimulatorScene](SimulatorScene.md), [Panel](../shared-layout/Panel.md), [IsoDiagram](../shared-three/IsoDiagram.md), [SceneStage](../shared-three/SceneStage.md), [StageAnchor](../shared-three/StageAnchor.md), [Button](../shared-ui/Button.md), [RangeSlider](../shared-ui/RangeSlider.md), [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

- Top bar: algorithm control and the request rate slider (1 to 8 a second).
- `SceneStage` with `SimulatorScene`, or `IsoDiagram` as fallback. The fallback also draws packets.
- Overlay: labels "Clients", "Load balancer", "A", "B" and "C, slow".
- Bottom bar: server B button (primary), traffic button, served and rejected counts.

## Props

| Prop         | Type                  | Default  | Meaning                                                   |
| ------------ | --------------------- | -------- | --------------------------------------------------------- |
| `controller` | `SimulatorController` | required | The `SimulatorController` that holds all simulator state. |

## States

| State         | Look and text                                                  |
| ------------- | -------------------------------------------------------------- |
| Running       | Packets move. Button says "Pause traffic".                     |
| Paused        | Button says "Run traffic". Starts paused under reduced motion. |
| Server B down | B is a red frame, the main button says "Restore server B".     |

## Accessibility

- The counts are not a live region, because they change many times a second.
- The server state is written in words in `ServerLoadList`.

## Tests

`src/features/lesson/LessonPage.test.ts`.
