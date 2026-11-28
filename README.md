# Primer Lab

An interactive course for system design interviews, built with Svelte 5 and three.js. The content is adapted from [The System Design Primer](https://github.com/donnemartin/system-design-primer) by Donne Martin.

It renders fully in the browser (client side). There is no server and no account.

| Page          | Route         | What you do                                                                       |
| ------------- | ------------- | --------------------------------------------------------------------------------- |
| Learning map  | `#/`          | Follow a request through nine building blocks and browse all topics and questions |
| Topics        | `#/topics`    | Read every topic from the primer, with local navigation                           |
| Lesson        | `#/lesson`    | Run a load balancer simulator, compare algorithms, take a server down             |
| Lab           | `#/lab`       | Scale a Pastebin design until every part is within its limit                      |
| Questions     | `#/questions` | Read all eight worked interview solutions in four steps                           |
| Object design | `#/ood`       | Read the six object-oriented design solutions                                     |
| Review        | `#/review`    | Flashcards with a saved schedule, uptime calculator, latency numbers              |
| Appendix      | `#/appendix`  | Powers of two, latency numbers, extra questions and references                    |

The topbar groups pages into Learn, Practice and Review menus. Search finds any section, solution or code example.

## Quick start

You need Node 22.12 or later, pnpm 10 and `make`.

```sh
npm install --global pnpm@10.28.0   # once, if you do not have pnpm
make install                        # exact versions from the lockfile
make dev                            # http://localhost:5173
```

In a git repository, run `make setup` instead of `make install` to add the git hooks too.

## Commands

Run `make` to see every target.

| Command                        | Does                                                       |
| ------------------------------ | ---------------------------------------------------------- |
| `make dev`                     | Dev server with hot reload                                 |
| `make build`                   | Static site in `dist/`                                     |
| `make preview`                 | Build, then serve `dist/` locally                          |
| `make check`                   | Format, lint, types, architecture, design docs, DESIGN.md  |
| `make test`                    | Unit and component tests                                   |
| `make coverage`                | Tests with coverage thresholds for `model/` folders        |
| `make e2e-install`             | Download the test browser, once                            |
| `make e2e`                     | Browser tests and accessibility checks, desktop and mobile |
| `make ci`                      | Install, check, coverage and build                         |
| `make format`, `make lint-fix` | Fix what can be fixed                                      |
| `make docker-run`              | Build the image and serve it on port 8080                  |
| `make clean`, `make distclean` | Remove output, or output and dependencies                  |

## Project layout

```text
src/
  main.ts              entry point
  app/                 shell and route to page table
  features/            one folder for each learning feature (vertical slice)
    <feature>/
      <Name>Page.svelte
      components/      Svelte views of this feature
      model/           plain TypeScript: data and rules
      state/           reactive wrappers (*.svelte.ts)
  shared/
    content/           generated primer data, typed nodes and renderers
    layout/            topbar, dropdowns, search dialog and page layout
    ui/                 buttons and small controls
    three/             3D helpers
    router/            hash routes and query helpers
    theme/             saved theme choice
    storage/           localStorage helpers
    styles/            design tokens
tests/                 test setup and browser tests
scripts/               content generator, architecture and design doc checks
docs/                  architecture and one design doc per page and component
deploy/                nginx configuration

`make content` regenerates `src/shared/content/data/` from the English README,
the worked solutions, the Python examples and the three Anki decks in the parent
repository. The generated data is committed, so the app builds on its own.
```

## Documentation

- [AGENTS.md](AGENTS.md): how to work in this repository, for people and coding agents.
- [DESIGN.md](DESIGN.md): tokens and visual rules.
- [docs/architecture.md](docs/architecture.md): how the app is put together and why.
- [docs/designs](docs/designs/README.md): every page and component.

## Deploy

`make build` writes a static site to `dist/`. Asset paths are relative and routes use the hash, so the folder works on any static host, including a sub folder such as GitHub Pages. No rewrite rules are needed.

For a container, `make docker-run` serves the site with an unprivileged nginx on port 8080.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. Without WebGL 2, the map and the lesson show a flat SVG drawing.

## Licence

The course content is adapted from The System Design Primer under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep the credit in the footer. See [NOTICE.md](NOTICE.md).

No licence has been chosen for the code yet. Add a `LICENSE` file before you publish the repository.
