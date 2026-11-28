# Architecture

## Overview

Primer Lab is a static single page app. Svelte renders every screen in the browser, three.js draws the request map and data-driven topic topologies, and `localStorage` keeps the theme, flashcard schedule and learning-path progress.

```mermaid
flowchart TD
  main[main.ts] --> app[app/App.svelte]
  app --> pages[app/pages.ts]
  pages --> path[features/path]
  pages --> map[features/map]
  pages --> lesson[features/lesson]
  pages --> lab[features/lab]
  pages --> review[features/review]
  pages --> topics[features/topics]
  pages --> questions[features/questions]
  pages --> ood[features/ood]
  pages --> appendix[features/appendix]
  pages --> missing[features/not-found]
  map --> shared[shared]
  lesson --> shared
  lab --> shared
  review --> shared
  missing --> shared
  app --> shared
```

## Inside a feature

Dependencies point towards the model.

```mermaid
flowchart LR
  page[Page] --> components
  page --> state
  state --> model
  components --> model
  components --> sharedui[shared UI and 3D]
```

The lab has no `state/` folder: its page state is four values, so the page holds them. The lesson and the review have a state class because they own a clock or storage.

## Routing

`shared/router/route.ts` is the route table. The hash (`#/lab`) selects the page, so no server rules are needed. `App.svelte` sets the title and moves focus on each change.

## Rendering the diagrams

One projection serves three renderers, so labels and click targets line up with the picture.

```mermaid
flowchart TD
  geometry[feature model/geometry.ts<br/>blocks in stage pixels] --> iso[shared/three/isometric.ts]
  iso --> scene[Threlte scene]
  iso --> svg[IsoDiagram SVG fallback]
  iso --> labels[StageAnchor labels and BlockHitAreas]
  stage[SceneStage] --> scene
  stage --> svg
```

`SceneStage` shows the SVG while the 3D code loads, when loading fails and when WebGL 2 is missing.

## Lesson simulation

```mermaid
sequenceDiagram
  participant Frame as Animation frame
  participant Controller as SimulatorController
  participant Model as LoadBalancerSimulation
  participant View as Panel and scene
  Frame->>Controller: tick(seconds)
  Controller->>Model: step(at most 0.1 s, algorithm, rate)
  Controller->>Model: snapshot()
  Controller->>View: new snapshot
```

## Content generation

`scripts/build-content.mjs` reads the English sources in the parent repository and writes
`src/shared/content/data/*.json`. The data is committed, so the app builds without the source
repository. `make content` regenerates it and `make content-test` checks that every section,
solution, deck and image is still represented.

```mermaid
flowchart LR
  readme[README.md] --> generator[build-content.mjs]
  solutions[solutions/*] --> generator
  anki[resources/flash_cards] --> generator
  generator --> data[shared/content/data/*.json]
  data --> renderer[shared/content/components]
  renderer --> topics
  renderer --> questions
  renderer --> appendix
```

Links into the primer are rewritten to local hash routes. Images are copied into
`public/primer/`. External links open in a new tab.

## Search and deep links

`router.query` is read from the hash query, so `#/topics?section=cache` and
`#/questions?name=twitter` open a specific item. `router.version` changes on every hash event,
including query-only changes. The topbar's `SearchDialog` uses a generated index and links to
those deep links.

## Storage

| Key                          | Value                               | If missing or broken      |
| ---------------------------- | ----------------------------------- | ------------------------- |
| `primer-lab:theme`           | `"paper"` or `"night"`              | Follow the system setting |
| `primer-lab:review-schedule` | Card id to due time in milliseconds | All cards are due         |
| `primer-lab:path`            | Versioned path progress and depth   | Empty progress            |

`index.html` repeats the theme rule in a small inline script, so the first paint has the right theme. If you change `resolveTheme()`, change the script too. A strict Content Security Policy would need a hash for that script.

## Decisions

| Decision                         | Reason                                                              | Cost                                              |
| -------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------- |
| Vite and Svelte, no SvelteKit    | Only client rendering is needed                                     | No server rendering, so search engines see little |
| Own hash router                  | Five routes; works on any static host                               | No nested routes or data loading                  |
| Threlte over plain three.js      | Scenes stay declarative Svelte components                           | One more dependency                               |
| No `@threlte/extras` in app code | It made the build much larger; block picking is a small SVG overlay | Pointer picking is limited to block shapes        |
| Flat vertex colours, no lights   | Matches the print style and the SVG fallback                        | No realistic shading                              |
| Lab board in HTML and SVG        | It is text heavy and flat                                           | A different look from the 3D stages               |
| Lazy loaded scenes               | Keeps three.js out of the first download                            | A short moment with the SVG version               |
| TypeScript 6                     | The lint and Svelte check tools do not support 7 yet                | Upgrade later                                     |

## Known limits

- Without WebGL the map shows no packets, so its motion button changes nothing visible.
- Lesson, lab and map choices reset when you leave the page.
- Lesson progress is stored; step position inside a question is in the hash.
- The simulator and capacity numbers are teaching values.
