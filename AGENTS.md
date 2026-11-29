# AGENTS.md

Instructions for coding agents and people working in this repository.

## Project

Primer Lab is a client side rendered course about system design: Svelte 5 (runes), TypeScript, Vite, Threlte and three.js. No server, no SvelteKit, no CSS framework. Content comes from The System Design Primer (CC BY 4.0). It is an ordered path of small lessons, not a wall of prose. The footer is the only outbound link.

## Setup and commands

Node 22.12 or later, pnpm 10, `make`.

```sh
make install      # or `make setup` to add git hooks
make dev          # dev server
make check        # all static checks
make test         # unit and component tests
make ci           # what CI runs before the browser tests
make e2e          # browser tests (run `make e2e-install` once)
```

Run one test file with `pnpm exec vitest run src/features/lab/LabPage.test.ts`.

Use pnpm only. Commit `pnpm-lock.yaml` with every dependency change.

## Architecture

Vertical slices by domain, not layers by file type.

| Folder                 | Holds                                                         | May import              |
| ---------------------- | ------------------------------------------------------------- | ----------------------- |
| `src/app/`             | Shell, route to page table                                    | `features`, `shared`    |
| `src/features/<name>/` | Everything one learning feature needs                         | its own files, `shared` |
| `src/shared/`          | Code that two or more features need, with no domain knowledge | `shared`                |

`src/shared/content/data/` holds generated JSON from the English primer sources. Do not edit it by
hand; run `make content` after changing the generator or the source material.

Inside a feature:

- `model/`: data and rules in plain TypeScript. No Svelte, no Threlte, no three.js, no DOM. Time and randomness are passed in.
- `state/`: `*.svelte.ts` classes that connect a model to the screen.
- `components/`: views. Data comes in as props, events go out as callbacks.
- `<Name>Page.svelte`: puts the feature together and owns page state.

Rules:

1. A feature never imports another feature. Link between pages with `hrefFor()`.
2. `shared/` never imports from `features/` or `app/`.
3. Move code to `shared/` when a second feature needs it, not before.

`make arch-check` enforces rules 1 and 2 and keeps `model/` plain. Background: [docs/architecture.md](docs/architecture.md).

## Code conventions

- **KISS.** Write the simplest code that solves the problem. No speculative options.
- **DRY.** One source for each fact: tokens in `tokens.css`, projection in `isometric.ts`, routes in `route.ts`.
- **SOLID.** Small units with one reason to change. Extend by adding data, for example a new routing strategy in `strategies.ts`, rather than adding branches.
- **Comments** are only for public things: a file header, an exported function or class, a public method, and the `@component` comment at the top of each Svelte file. Private and internal code explains itself through names and small functions.
- TypeScript is strict, with `noUncheckedIndexedAccess`. No `any`.
- Svelte 5 runes only: `$props`, `$state`, `$derived`, `$effect`. Prefer `$derived` over `$effect`. Use `$state.raw` for values that are replaced, not mutated.
- A component with props declares them in `interface Props`.
- Use `$shared` and `$features` to reach into another top folder; inside a feature use relative paths.
- Prettier formats everything. Do not format by hand.

## 3D rules

- Author positions in stage pixels and convert with `shared/three/isometric.ts`. Do not write world coordinates by hand.
- Every scene needs an SVG fallback built from the same model, passed to `SceneStage`.
- Load scenes with a dynamic import so three.js stays out of the first download.
- No lights. Colour comes from vertex colours and the CSS tokens. Tone mapping stays off.
- Dispose geometries you create.
- Run a frame task only while something moves.
- Do not add `@threlte/extras` to the app code: it adds a large amount to the build. It is a development dependency for `@threlte/test`.

## Design rules

Read [DESIGN.md](DESIGN.md) before changing the interface. In short:

- Use tokens, never raw colours.
- One red accent; one filled primary button per view.
- No cards inside cards, no resting shadows, no gradients.
- Sentence case, text at 13 px or more, targets at 44 px or more.
- State in words as well as colour. Motion can be paused and respects reduced motion.
- Check both themes and a narrow screen.

## Writing text

Plain, short English. Headings name the thing. Buttons are a verb and an object. Say when numbers are simplified. Keep the source credit.

## Recipe: add a lesson

1. Create `src/features/<name>/` with `model/`, `components/` and `<Name>Page.svelte`.
2. Write the model and its tests first.
3. Build the view from `PageIntro`, `Split`, `Panel` and the shared controls.
4. For a 3D view, add `model/geometry.ts` in stage pixels, a scene component and a fallback.
5. Add the route to `ROUTES` in `shared/router/route.ts`, then the page to `app/pages.ts`.
6. Link it from the map catalogue.
7. Add a design doc for each new component and list it in `docs/designs/README.md`.
8. Add the page to `tests/e2e/pages.ts` and `src/app/App.test.ts`.
9. Run `make ci`.

## Recipe: enrich a lesson

1. Write one Markdown file at `scripts/content/enrichment/<lesson-id>.md`.
2. Use the exact headings in `FACETS` in `scripts/path.data.mjs`: Key points, What it is, How it works, The picture (optional), Why it exists, When to use it, A real example and Read more (optional).
3. Keep three to five key points and stay inside each facet's word budget. Use plain, short English and plain-text citations only; never add URLs or outbound links.
4. Ground the text in the parent primer's matching topic or solution. Keep the lesson id stable.
5. Run `make content`, then `make content:test`. Never hand-edit `src/shared/content/data/*.json`; the builder checks the enrichment hash and fails if it is stale.
6. Bind the lesson's visual in `src/shared/diagram/model/registry.ts`. Per-spec geometry tests must pass.

## Testing

| Level                     | Tool            | Where                              |
| ------------------------- | --------------- | ---------------------------------- |
| Model                     | Vitest          | `features/*/model/*.test.ts`       |
| Component                 | Testing Library | next to the component or page      |
| 3D scene graph            | `@threlte/test` | `*Scene.test.ts`, `camera.test.ts` |
| Browser and accessibility | Playwright, axe | `tests/e2e/`                       |

- Test behaviour a learner can see. Query by role and name.
- jsdom has no WebGL, so page tests exercise the SVG fallback. Check the 3D view in a browser.
- `model/` folders have coverage thresholds.
- A bug fix starts with a failing test.

## Done means

- [ ] `make ci` passes.
- [ ] `make e2e` passes when the interface changed.
- [ ] Design docs describe the new behaviour and props.
- [ ] Both themes, a phone width, keyboard only and reduced motion were checked.

## Do not

- Do not add a UI kit, CSS framework or router library without a clear need.
- Do not turn off a lint or type rule to make a check pass.
- Do not edit `pnpm-lock.yaml` by hand.
- Do not rename flashcard ids or the storage prefix: saved schedules and themes depend on them.
- Do not remove the footer credit.
- Do not add outbound links to content; sources are plain text citations and videos are click-to-load notes.
- Do not rename `primer-lab:path`; saved progress depends on it.
