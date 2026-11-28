# LabPage

Source: `src/features/lab/LabPage.svelte`

Route: `#/lab` · Tab title: "Pastebin exercise | Primer Lab" · Mockup: [Lab](../mockups/Lab.dc.html)

## Purpose

Practise the "design Pastebin" interview question. The learner adds parts until the design holds 100 times the average traffic, and reads the trade-off of each part.

## Layout

```text
│ h1 "Pastebin system design exercise"   lead            │
│ ┌ ArchitectureBoard (8) ────────────┐ ┌ Panel (4) ───┐ │
│ │ traffic level      reads, writes  │ │ Parts + button
│ │ boxes and wires                   │ │ trade-off    │ │
│ │ verdict                           │ │ Interview steps
│ └───────────────────────────────────┘ └──────────────┘ │
```

Components: [PageIntro](../components/shared-layout/PageIntro.md), [Split](../components/shared-layout/Split.md), [ArchitectureBoard](../components/lab/ArchitectureBoard.md), [Panel](../components/shared-layout/Panel.md), [PanelSection](../components/shared-layout/PanelSection.md), [PartsPanel](../components/lab/PartsPanel.md), [InterviewSteps](../components/lab/InterviewSteps.md).

## Props

None.

## States

| State             | Start value            | After "Reset the board" |
| ----------------- | ---------------------- | ----------------------- |
| Traffic           | 100 times              | 100 times               |
| Parts             | Only the load balancer | Only the load balancer  |
| Last changed part | None                   | None                    |
| Interview step    | Scale                  | Unchanged               |

Nothing is saved after leaving the page.

At the start the web servers are at 147% and the SQL primary at 733%. With every part added they are at 80% and 89%. The limits are invented for teaching and live in `model/capacity.ts`.

Main flow: choose "Add suggested part" three times until every part is within its limit.

## Accessibility

- The verdict and the trade-off are announced.
- Overload is shown with words and a border, not colour alone.

## Tests

`src/features/lab/LabPage.test.ts`, `src/features/lab/model/capacity.test.ts`.
