# MapPage

Source: `src/features/map/MapPage.svelte`

Route: `#/` · Tab title: "Learning map | Primer Lab" · Mockup: [Main](../mockups/Main.dc.html)

## Purpose

The landing page. In one screen it says what the course is, lets the learner explore how one request travels through a system, and lists every topic and interview question.

## Layout

```text
┌ AppHeader ─────────────────────────────────────────────┐
│ h1 "System design course…" (hero)   lead               │
│                                     [Start first lesson] [Try Pastebin exercise]
│ ┌ RequestMap (8 of 12) ─────────────┐ ┌ Panel (4) ───┐ │
│ │ The path of one request   [Pause] │ │ NodeDetails  │ │
│ │            live map               │ │──────────────│ │
│ │                                   │ │ TimelinePicker
│ └───────────────────────────────────┘ └──────────────┘ │
│ Topics in the course          4 open columns           │
│ Interview questions           4 open columns           │
└ AppFooter ─────────────────────────────────────────────┘
```

Top padding is 72 px and sections are 96 px apart. Below 1024 px the intro and the map row stack. Below 700 px of map width the map scrolls sideways.

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [RequestMap](../components/map/RequestMap.md), [Panel](../components/shared-layout/Panel.md), [PanelSection](../components/shared-layout/PanelSection.md), [NodeDetails](../components/map/NodeDetails.md), [TimelinePicker](../components/map/TimelinePicker.md), [TopicColumns](../components/map/TopicColumns.md), [QuestionList](../components/map/QuestionList.md).

## Props

None.

## States

| State          | Start value                     | Kept after leaving |
| -------------- | ------------------------------- | ------------------ |
| Selected block | Load balancer                   | No                 |
| Study timeline | Medium                          | No                 |
| Map motion     | On, or off under reduced motion | No                 |

Main flows:

1. Pick a block on the map: the side panel explains it and its cost.
2. Choose "Start first lesson": the lesson opens.
3. Choose "Try Pastebin exercise": the lab opens.

## Accessibility

- One `h1`; "Topics in the course" and "Interview questions with solutions" name their sections.
- Every block can be picked with the keyboard through its label button.

## Tests

`src/features/map/MapPage.test.ts`, `src/features/map/model/map.test.ts`.
