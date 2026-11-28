# LessonPage

Source: `src/features/lesson/LessonPage.svelte`

Route: `#/lesson` · Tab title: "Load balancer lesson | Primer Lab" · Mockup: [Lesson](../mockups/Lesson.dc.html)

## Purpose

Teach load balancing by experiment. Server C is three times slower than A and B, so the learner can see how each routing algorithm copes, and what happens when a server fails.

## Layout

```text
│ h1 "Load balancer lesson"              lead            │
│ ┌ SimulatorPanel (8) ───────────────┐ ┌ Panel (4) ───┐ │
│ │ algorithm        requests slider  │ │ Server load  │ │
│ │ clients → balancer → A, B, C      │ │ Lesson notes │ │
│ │ [Take server B down] [Pause]  counts │ Quiz        │ │
│ └───────────────────────────────────┘ └──────────────┘ │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [SimulatorPanel](../components/lesson/SimulatorPanel.md), [Panel](../components/shared-layout/Panel.md), [PanelSection](../components/shared-layout/PanelSection.md), [ServerLoadList](../components/lesson/ServerLoadList.md), [LessonNotes](../components/lesson/LessonNotes.md), [RoutingQuiz](../components/lesson/RoutingQuiz.md).

## Props

None.

## States

The page creates one `SimulatorController` and starts its frame loop on mount. It stops the loop on unmount, so every visit starts fresh.

| State        | Start value                             |
| ------------ | --------------------------------------- |
| Algorithm    | Round robin                             |
| Request rate | 4 a second                              |
| Traffic      | Running, or paused under reduced motion |
| Server B     | Up                                      |
| Notes        | Purpose                                 |
| Quiz         | No answer                               |

Main flows:

1. Watch server C fill up under round robin.
2. Switch to "Least loaded" and compare.
3. Take server B down and watch requests move to A and C.
4. Answer the layer question.

The teaching model: 0.8 s of work per request on A and B, 2.4 s on C, 2 requests at once per server, a queue of 12, and 1.4 s of travel. The numbers are simplified and the footer says so.

## Accessibility

- Server health is written in words.
- Motion can be paused.
- Quiz feedback is announced.

## Tests

`src/features/lesson/LessonPage.test.ts`, `src/features/lesson/model/loadBalancer.test.ts`, `src/features/lesson/SimulatorScene.test.ts`.
