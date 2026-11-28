# VideoNote

Source: `src/shared/content/components/VideoNote.svelte`

## Purpose

Offers a video lecture without contacting YouTube until the learner chooses to play it. The lesson text teaches the same points on its own.

## Anatomy

```text
│ ported note in two sentences                    │
│ [ Play video: <title> ]                         │
│ Opens YouTube when played.                      │
```

## Props

- `id` — YouTube video id, from the generated notes.
- `title` — title of the lecture.
- `note` — ported takeaway from the source.

## States

| State   | Appearance                                 |
| ------- | ------------------------------------------ |
| paused  | Nothing loads from YouTube; a button shows |
| playing | `youtube-nocookie.com` iframe is mounted   |

## Accessibility

- The state is stated in words below the button.
- The iframe has a title.

## Tests

Rendered on the "start here" and CAP lessons; covered by `tests/e2e`.
