# Design docs

One document for every page and component. Visual rules and tokens live in [DESIGN.md](../../DESIGN.md).

Each document names its source file and covers purpose, layout, props, states, accessibility and tests. `make docs-check` fails when a component has no document, a prop is missing or this index is out of date.

## Pages

| Page                                    | Route             | Purpose                                                                                                                                |
| --------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| [MapPage](pages/MapPage.md)             | `#/`              | The landing page.                                                                                                                      |
| [LessonPage](pages/LessonPage.md)       | `#/lesson`        | Teach load balancing by experiment.                                                                                                    |
| [LabPage](pages/LabPage.md)             | `#/lab`           | Practise the "design Pastebin" interview question.                                                                                     |
| [ReviewPage](pages/ReviewPage.md)       | `#/review`        | Revise before an interview: recall five key ideas with spaced repetition, work out combined uptime and get a feel for latency numbers. |
| [NotFoundPage](pages/NotFoundPage.md)   | any other address | Tell the learner the address is wrong and give one way back.                                                                           |
| [TopicsPage](pages/TopicsPage.md)       | `#/topics`        | Read every system design topic from the primer.                                                                                        |
| [QuestionsPage](pages/QuestionsPage.md) | `#/questions`     | Read all eight worked interview solutions.                                                                                             |
| [OodPage](pages/OodPage.md)             | `#/ood`           | Read the six object-oriented design solutions.                                                                                         |
| [AppendixPage](pages/AppendixPage.md)   | `#/appendix`      | Read the primer appendix.                                                                                                              |
| [PathPage](pages/PathPage.md)           | `#/path`          | Follow the ordered learning path with saved progress.                                                                                  |
| [LearnPage](pages/LearnPage.md)         | `#/learn/...`     | Read one lesson block at a time.                                                                                                       |
| [ItemPage](pages/ItemPage.md)           | `#/practice/...`  | Read one step of a design or solution.                                                                                                 |

## App shell

| Component                    | Purpose                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------- |
| [App](components/app/App.md) | The application shell: skip button, header, the current page and the footer. |

## Shared layout

| Component                                                         | Purpose                                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [AppFooter](components/shared-layout/AppFooter.md)                | The single credit line required by the content licence, with an optional note about a page. |
| [AppHeader](components/shared-layout/AppHeader.md)                | Product mark, main navigation and the theme switch.                                         |
| [BrandMark](components/shared-layout/BrandMark.md)                | The product mark, a red quarter circle, followed by the name.                               |
| [PageIntro](components/shared-layout/PageIntro.md)                | The page heading and its one line lead, with optional actions.                              |
| [Panel](components/shared-layout/Panel.md)                        | The card surface, with optional toolbar and bottom bar.                                     |
| [PanelSection](components/shared-layout/PanelSection.md)          | One block of a side panel, separated from its neighbours by a hairline.                     |
| [Split](components/shared-layout/Split.md)                        | The one page grid: twelve columns split eight and four, stacked below 1024 pixels.          |
| [NavDropdown](components/shared-layout/NavDropdown.md)            | A topbar menu with a button and a panel of links.                                           |
| [SearchDialog](components/shared-layout/SearchDialog.md)          | A dialog that searches the generated course index.                                          |
| [Figure](components/shared-content/Figure.md)                     | A source figure with its credit as text.                                                    |
| [VideoNote](components/shared-content/VideoNote.md)               | A click-to-load lecture player with a ported note.                                          |
| [PathNav](components/path/PathNav.md)                             | Previous and Next across the learning path.                                                 |
| [TopologyScene](components/shared-three/TopologyScene.md)         | A data-driven three.js topology scene.                                                      |
| [TopologyFigure](components/shared-three/TopologyFigure.md)       | A topology panel with SVG fallback and pause control.                                       |
| [EditorialDiagram](components/shared-diagram/EditorialDiagram.md) | A compact architecture diagram with masked labels.                                          |

## Shared controls

| Component                                                    | Purpose                                                         |
| ------------------------------------------------------------ | --------------------------------------------------------------- |
| [Button](components/shared-ui/Button.md)                     | The app button.                                                 |
| [LinkRows](components/shared-ui/LinkRows.md)                 | A list of links separated by hairlines.                         |
| [Meter](components/shared-ui/Meter.md)                       | A thin horizontal bar for a value between 0 and 1.              |
| [RangeSlider](components/shared-ui/RangeSlider.md)           | A labelled native range input with a readable value next to it. |
| [SegmentedControl](components/shared-ui/SegmentedControl.md) | A small set of exclusive choices shown side by side.            |
| [ToggleSwitch](components/shared-ui/ToggleSwitch.md)         | A full width on and off row.                                    |

## Shared 3D and diagrams

| Component                                                 | Purpose                                                                                                                       |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [Block](components/shared-three/Block.md)                 | One isometric block in a Threlte scene, with its contact shadow.                                                              |
| [BlockHitAreas](components/shared-three/BlockHitAreas.md) | Invisible click targets laid exactly over the blocks, so a block can be picked in the 3D scene and in the SVG fallback alike. |
| [IsoCamera](components/shared-three/IsoCamera.md)         | The fixed orthographic camera that matches `isometric.ts`.                                                                    |
| [IsoDiagram](components/shared-three/IsoDiagram.md)       | The flat SVG drawing of a scene, built from the same blocks and world positions as the 3D version.                            |
| [Packet](components/shared-three/Packet.md)               | A request travelling between blocks.                                                                                          |
| [SceneStage](components/shared-three/SceneStage.md)       | A fixed ratio stage that shows a 3D scene with HTML labels on top.                                                            |
| [StageAnchor](components/shared-three/StageAnchor.md)     | Centres HTML content on a stage pixel position, scaling with the stage.                                                       |
| [ThreeCanvas](components/shared-three/ThreeCanvas.md)     | The WebGL canvas with the shared camera.                                                                                      |
| [Wire](components/shared-three/Wire.md)                   | A one pixel line through a list of world positions.                                                                           |

## Shared content

| Component                                                 | Purpose                                                    |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| [ContentNodes](components/shared-content/ContentNodes.md) | Renders generated prose, lists, tables, code and diagrams. |
| [InlineText](components/shared-content/InlineText.md)     | Renders generated inline text, links, code and images.     |
| [FlowDiagram](components/shared-content/FlowDiagram.md)   | Draws solution architectures as animated inline SVG.       |

## Map feature

| Component                                            | Purpose                                                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [NodeDetails](components/map/NodeDetails.md)         | What the selected block does, what it costs and where to read more.                           |
| [QuestionList](components/map/QuestionList.md)       | The solved interview questions.                                                               |
| [RequestMap](components/map/RequestMap.md)           | The map panel: the scene, a label button for every block and the control that pauses motion.  |
| [RequestMapScene](components/map/RequestMapScene.md) | The Threlte scene of the request map: blocks, wires and packets that loop along three routes. |
| [TimelinePicker](components/map/TimelinePicker.md)   | Study advice that depends on how much time is left before the interview.                      |
| [TopicColumns](components/map/TopicColumns.md)       | Every course topic in four open columns.                                                      |

## Topics feature

| Component                                                   | Purpose                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| [TopicIllustration](components/topics/TopicIllustration.md) | Interactive 3D illustration of the current topic.               |
| [TopicScene](components/topics/TopicScene.md)               | Threlte scene that sends one request to the picked destination. |

## Lesson feature

| Component                                             | Purpose                                                                              |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [LessonNotes](components/lesson/LessonNotes.md)       | Three short sets of notes about load balancers, one visible at a time.               |
| [RoutingQuiz](components/lesson/RoutingQuiz.md)       | One question that checks the difference between layer 4 and layer 7 routing.         |
| [ServerLoadList](components/lesson/ServerLoadList.md) | Queue length and health of every server, in words and as a bar.                      |
| [SimulatorPanel](components/lesson/SimulatorPanel.md) | The simulator: algorithm and traffic controls, the live scene and the counters.      |
| [SimulatorScene](components/lesson/SimulatorScene.md) | The Threlte scene of the lesson: blocks, wires and the requests currently in flight. |

## Lab feature

| Component                                                | Purpose                                                                                |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [ArchitectureBoard](components/lab/ArchitectureBoard.md) | The diagram of the design under test, with the traffic control and the verdict.        |
| [BoardNode](components/lab/BoardNode.md)                 | One box on the architecture board.                                                     |
| [InterviewSteps](components/lab/InterviewSteps.md)       | The primer's four interview steps applied to Pastebin, one visible at a time.          |
| [PartsPanel](components/lab/PartsPanel.md)               | Switches for the optional parts, a helper button and the trade-off of the last change. |

## Review feature

| Component                                                 | Purpose                                                                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [Flashcard](components/review/Flashcard.md)               | One card with its question or answer.                                                 |
| [LatencyLadder](components/review/LatencyLadder.md)       | Nine latency numbers on a logarithmic scale, in real time or stretched to human time. |
| [UptimeCalculator](components/review/UptimeCalculator.md) | Combined availability of two services in sequence and in parallel.                    |

## Mockups

The first screen designs are in [mockups](mockups/README.md).

## Adding a component

1. Add the `.svelte` file with an `@component` comment.
2. Add `components/<group>/<Name>.md`, or `pages/<Name>.md` for a file ending in `Page.svelte`. Copy the headings from a similar document.
3. Link it here and run `make docs-check`.
