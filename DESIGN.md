---
version: alpha
name: Primer Lab
description: Bauhaus paper and night themes with rounded shapes, near neutral surfaces and one red accent.
colors:
  primary: '#b81d17'
  ground: '#f2efe8'
  card: '#fbf9f4'
  ink: '#1a1815'
  muted: '#5c574e'
  line: 'rgba(26, 24, 21, 0.14)'
  line-strong: 'rgba(26, 24, 21, 0.38)'
  hover: 'rgba(26, 24, 21, 0.09)'
  stage: '#e9e5db'
  action: '#b81d17'
  on-action: '#ffffff'
  block-top: '#fffdf9'
  block-left: '#d5cebf'
  block-right: '#b8b0a0'
  wire: '#9a9487'
  shadow: '#1a1815'
  night-ground: '#0f0e0d'
  night-card: '#181715'
  night-ink: '#f1ede3'
  night-muted: '#aba598'
  night-line: 'rgba(241, 237, 227, 0.14)'
  night-line-strong: 'rgba(241, 237, 227, 0.38)'
  night-hover: 'rgba(241, 237, 227, 0.08)'
  night-stage: '#131210'
  night-action: '#ff5a4e'
  night-on-action: '#1a0503'
  night-block-top: '#4a4740'
  night-block-left: '#302e29'
  night-block-right: '#22201d'
  night-wire: '#625f57'
  night-shadow: '#000000'
typography:
  display:
    fontFamily: Outfit
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.035em
  page-title:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.03em
  section-title:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.025em
  heading:
    fontFamily: Outfit
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  s: 8px
  m: 12px
  l: 20px
spacing:
  '1': 4px
  '2': 8px
  '3': 12px
  '4': 16px
  '5': 24px
  '6': 32px
  '7': 48px
  '8': 64px
  '9': 96px
components:
  page:
    backgroundColor: '{colors.ground}'
    textColor: '{colors.ink}'
    typography: '{typography.body}'
  page-night:
    backgroundColor: '{colors.night-ground}'
    textColor: '{colors.night-ink}'
  panel:
    backgroundColor: '{colors.card}'
    textColor: '{colors.ink}'
    rounded: '{rounded.l}'
  panel-night:
    backgroundColor: '{colors.night-card}'
    textColor: '{colors.night-ink}'
  footer-text:
    backgroundColor: '{colors.ground}'
    textColor: '{colors.muted}'
    typography: '{typography.small}'
  footer-text-night:
    backgroundColor: '{colors.night-ground}'
    textColor: '{colors.night-muted}'
  button-primary:
    backgroundColor: '{colors.action}'
    textColor: '{colors.on-action}'
    typography: '{typography.control}'
    rounded: '{rounded.s}'
    height: 44px
  button-primary-night:
    backgroundColor: '{colors.night-action}'
    textColor: '{colors.night-on-action}'
  segment-selected:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.ground}'
    rounded: '{rounded.s}'
    height: 44px
  segment-selected-night:
    backgroundColor: '{colors.night-ink}'
    textColor: '{colors.night-ground}'
  hairline:
    backgroundColor: '{colors.line}'
  control-outline:
    backgroundColor: '{colors.line-strong}'
  hover-fill:
    backgroundColor: '{colors.hover}'
  stage:
    backgroundColor: '{colors.stage}'
  block-top-face:
    backgroundColor: '{colors.block-top}'
  block-left-face:
    backgroundColor: '{colors.block-left}'
  block-right-face:
    backgroundColor: '{colors.block-right}'
  diagram-wire:
    backgroundColor: '{colors.wire}'
  contact-shadow:
    backgroundColor: '{colors.shadow}'
  hairline-night:
    backgroundColor: '{colors.night-line}'
  control-outline-night:
    backgroundColor: '{colors.night-line-strong}'
  hover-fill-night:
    backgroundColor: '{colors.night-hover}'
  stage-night:
    backgroundColor: '{colors.night-stage}'
  block-top-face-night:
    backgroundColor: '{colors.night-block-top}'
  block-left-face-night:
    backgroundColor: '{colors.night-block-left}'
  block-right-face-night:
    backgroundColor: '{colors.night-block-right}'
  diagram-wire-night:
    backgroundColor: '{colors.night-wire}'
  contact-shadow-night:
    backgroundColor: '{colors.night-shadow}'
---

# Primer Lab design system

## Overview

Primer Lab teaches system design with live diagrams. It should feel like a well printed study sheet: calm, exact and easy to scan. The style is Bauhaus on warm paper or at night, with rounded shapes, flat colour, black, white and one red.

Principles:

1. The diagram is the lesson. Everything else stays quiet.
2. Red means "act here" or "look here". Nothing else is red.
3. About 90 to 95% of every screen is neutral.
4. State is always written in words, as well as drawn.
5. Motion explains how data moves. It never decorates, and it can be paused.

The tokens above are the same as `src/shared/styles/tokens.css`. The CSS file is what the app reads; `make docs-check` fails when the two differ.

## Colors

Each token has a paper value and a `night-` value. In CSS the name is the same in both themes, for example `--color-ink`.

`primary` is the same colour as `action`; it exists for tools that expect that name.

| Token                                    | Paper         | Night      | Use                                             |
| ---------------------------------------- | ------------- | ---------- | ----------------------------------------------- |
| `ground`                                 | #f2efe8       | #0f0e0d    | Page background                                 |
| `card`                                   | #fbf9f4       | #181715    | Panels, labels, boxes                           |
| `ink`                                    | #1a1815       | #f1ede3    | Text and selected fills                         |
| `muted`                                  | #5c574e       | #aba598    | Secondary text                                  |
| `line`                                   | ink 14%       | ink 14%    | Hairlines                                       |
| `line-strong`                            | ink 38%       | ink 38%    | Control outlines                                |
| `hover`                                  | ink 9%        | ink 8%     | Hover fill                                      |
| `stage`                                  | #e9e5db       | #131210    | Behind diagrams and meters                      |
| `action`                                 | #b81d17       | #ff5a4e    | The accent                                      |
| `on-action`                              | #ffffff       | #1a0503    | Text on the accent                              |
| `block-top`, `block-left`, `block-right` | light to dark | grey steps | Faces of the 3D blocks                          |
| `wire`                                   | #9a9487       | #625f57    | Lines in diagrams                               |
| `shadow`                                 | #1a1815       | #000000    | Contact shadow, at 9% on paper and 50% at night |

The accent is used for: the one primary button of a view, the selected block, packets in flight, a failed or overloaded part, the focus ring, the request slider and the brand mark.

The theme follows the system setting until the learner chooses one. The choice is saved in the browser.

## Typography

One family: **Outfit**, in weights 400 and 500, bundled with the app. No other font and no bold above 500.

- `display` is only for the map page heading, and scales from 38 px.
- `page-title` scales from 36 px, and `section-title` from 28 px.
- Body text is 16 px. Labels in controls are 15 or 16 px. Notes may be 14 px. Nothing is under 13 px.
- Paragraphs are at most 60 characters wide.
- Numbers use tabular figures, so counters do not shift.
- Use sentence case. No capital letter labels, no letter spaced labels and no small text above a heading.
- A heading names the thing. It is not a question and has no colon.

## Layout

- Content width is the window minus 48 px, up to 1280 px.
- One grid: 12 columns with a 24 px gap, split 8 and 4. Below 1024 px the columns stack.
- Spacing uses the scale above: 4, 8, 12, 16, 24, 32, 48, 64, 96. The only exceptions are small optical values inside controls (6, 10 and 14 px) and the 72 px top space of the map page.
- Sections on a page are 64 or 96 px apart.
- Diagrams keep their shape. They never render below authored size. When too narrow they scroll sideways inside their own panel, centred at both ends; the page never scrolls sideways.
- Interactive targets are at least 44 px high.

## Elevation & Depth

The interface is flat. Surfaces are separated by tone and 1 px hairlines. There are no blurred shadows on cards or buttons.

Depth belongs to the diagrams: isometric blocks with three flat face colours and one offset, sharp contact shadow. No lights, gradients or glow.

Projection rules: the camera looks down at 30 degrees from the front corner, one world unit is 100 stage pixels, and a square tile draws as a 2:1 diamond. `src/shared/three/isometric.ts` is the only place that defines it.

Motion:

| Motion           | Timing                                       |
| ---------------- | -------------------------------------------- |
| Heading entrance | 0.7 s rise, lead 0.1 s later, `--ease-enter` |
| Panel entrance   | 0.9 s settle from 98%                        |
| Button press     | 0.15 s, `--ease-press`                       |
| Switch knob      | 0.18 s                                       |
| Block selection  | Eased lift of 0.1 world units                |
| Packets          | Continuous, with a pause control             |

Under reduced motion, entrances and transitions are off, and loops start paused.

## Shapes

- `s` (8 px): buttons, chips, meters and switch knobs.
- `m` (12 px): segmented controls, switch tracks and board boxes.
- `l` (20 px): panels.
- Blocks have lightly rounded edges. The brand mark is a red quarter circle.
- Dots are only used for packets.

## Components

Every component has a document in [docs/designs](docs/designs/README.md).

- **Button.** Primary is filled red, secondary is outlined. One primary per view. Label with a verb and an object.
- **Panel.** The only card. Divide it with hairlines through `PanelSection`; never put a card inside a card.
- **Segmented control.** For two to four exclusive choices. The selected one is ink.
- **Toggle switch.** For parts that are on or off. The whole row is the control.
- **Link rows.** Lists of topics are open rows with hairlines, not grids of cards.
- **Stage.** A diagram with a text alternative, HTML labels on top and an SVG version when 3D is not available.

## Do's and Don'ts

Do:

- Use tokens. Never write a raw colour in a component.
- Show state with words, shape or border, then colour.
- Check both themes and a narrow screen for every change.
- Keep one credit line for the source, in the footer.

Don't:

- Add a second accent colour.
- Add gradients, glass effects, glow or resting shadows.
- Put a panel inside a panel.
- Use two filled primary buttons in one view.
- Add text above headings, decorative badges or emoji.
- Animate something that carries no information.
