# Primer Lab

An interactive course for system design interviews, built with Svelte 5 and three.js. The content is adapted from [The System Design Primer](https://github.com/donnemartin/system-design-primer) by Donne Martin.

It renders fully in the browser (client side). There is no server and no account. The repo in the footer is the only outbound link in the interface; sources and lectures are ported into the course as text and click-to-load video notes.

| Page          | Route               | What you do                                                          |
| ------------- | ------------------- | -------------------------------------------------------------------- |
| Learning path | `#/path`            | Follow eight chapters with saved progress and a depth choice         |
| Lesson        | `#/learn/<topic>`   | Read one topic block at a time with diagrams and video notes         |
| Practice      | `#/practice/<name>` | Work through one step of an interview design                         |
| Object design | `#/object/<name>`   | Read one class of an object-oriented solution                        |
| Reference     | `#/reference/<id>`  | Read one reference section                                           |
| Request map   | `#/map`             | Explore the live three.js request map                                |
| Lab           | `#/lab`             | Scale a Pastebin design until every part is within its limit         |
| Review        | `#/review`          | Flashcards with a saved schedule, uptime calculator, latency numbers |

The topbar groups pages into Learn, Practice and Review menus, with a Continue link to the next unfinished lesson. Search finds any section, solution or code example. Progress and depth are saved in `localStorage`.

## Quick start

You need Node 22.12 or later, pnpm 10 and `make`.

```sh
npm install --global pnpm@10.28.0   # once, if you do not have pnpm
make install                        # exact versions from the lockfile
make dev                            # http://localhost:5173
```

In a git repository, run `make setup` instead of `make install` to add the git hooks too.

## Commands

| Command        | Does                                                          |
| -------------- | ------------------------------------------------------------- |
| `make dev`     | Dev server with hot reload                                    |
| `make build`   | Static site in `dist/`                                        |
| `make check`   | Format, lint, types, architecture, content and design docs    |
| `make test`    | Unit and component tests                                      |
| `make e2e`     | Browser tests and accessibility checks                        |
| `make content` | Regenerate content JSON and the learning path from the primer |
| `make ci`      | Install, check, coverage and build                            |

## Project layout

```text
src/
  app/                 shell and route to page table
  features/path/       learning path pages and lesson readers
  features/            other learning features (vertical slices)
  shared/content/      generated primer data, path data and renderers
  shared/diagram/      editorial SVG diagrams
  shared/three/        isometric projection, scenes and data-driven topologies
  shared/state/        saved path progress
  shared/layout/       topbar, dropdowns, search dialog and page layout
scripts/               content generator, integrity and design doc checks
docs/                  architecture and one design doc per page and component
```

`make content` regenerates `src/shared/content/data/` from the English README, the worked solutions, the Python examples and the three Anki decks in the parent repository. The generated data is committed, so the app builds on its own. `scripts/check-content-integrity.mjs` fails when a generated link, figure or credit would land wrong.

## Deploy

`make build` writes a static site to `dist/`. Asset paths are relative and routes use the hash, so the folder works on any static host, including a sub folder such as GitHub Pages.

## Licence

The course content is adapted from The System Design Primer under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep the credit in the footer. See [NOTICE.md](NOTICE.md).
