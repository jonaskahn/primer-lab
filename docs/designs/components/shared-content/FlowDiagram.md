# FlowDiagram

Source: `src/shared/content/components/FlowDiagram.svelte`

## Purpose

Shows a redrawn solution architecture as accessible inline SVG with an autoplaying request token.
The static labels and connectors carry the complete meaning; the moving dot only shows order.

## Anatomy

```text
figcaption · title + summary
┌ scroller ─────────────────────┐
│ svg · title + desc            │
│   wires → tokens → nodes      │
└──────────────────────────────┘
controls · Pause motion + status
```

## Props

- `spec`: a typed `DiagramSpec` from `shared/content/model/diagrams.ts`.

## States

| State          | Appearance                                                         |
| -------------- | ------------------------------------------------------------------ |
| Motion on      | A red dot follows each highlighted request path                    |
| Motion paused  | No tokens; the Pause button becomes Play motion                    |
| Narrow screen  | The authored-width diagram scrolls inside its centred local region |
| Reduced motion | Tokens are hidden and playback is not started                      |

## Accessibility

- The SVG has a title and a description naming the complete diagram.
- The scroll region is focusable and labelled.
- Motion can be paused with a native button; status is written in words.

## Tests

`src/shared/content/content.test.ts`, `tests/e2e/a11y.spec.ts`.
