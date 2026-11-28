# InlineText

Source: `src/shared/content/components/InlineText.svelte`

## Purpose

Renders one generated inline node: text, emphasis, strong text, code, a link or an image.

## Anatomy

```text
text **strong** *em* `code` [link](href) ![alt](src)
```

## Props

- `parts`: the inline parts to render in order.

## States

| State         | Appearance                                    |
| ------------- | --------------------------------------------- |
| Local link    | opens in the same tab, hash href              |
| External link | opens in a new tab with `noopener noreferrer` |
| Image         | scales to the panel width, loads lazily       |

## Accessibility

- Images use the source alt text.
- External links are marked by their target behaviour, not by colour alone.

## Tests

`src/shared/content/content.test.ts`.
