# ServerLoadList

Source: `src/features/lesson/components/ServerLoadList.svelte`

## Purpose

Queue length and health of every server, in words and as a bar.

Used by: [LessonPage](../../pages/LessonPage.md).  
Uses: [Meter](../shared-ui/Meter.md).

## Anatomy

One row per server: name (72 px), `Meter`, status word (112 px).

## Props

| Prop      | Type            | Default  | Meaning                                      |
| --------- | --------------- | -------- | -------------------------------------------- |
| `servers` | `ServerState[]` | required | Name, queue share and status of each server. |

## States

| Status     | Rule                                |
| ---------- | ----------------------------------- |
| Healthy    | Fewer than 3 requests in the queue. |
| Busy       | 3 to 5.                             |
| Overloaded | 6 or more. The queue holds 12.      |
| Down       | The server is out of service.       |

## Accessibility

The status is text. The bar is decoration.

## Tests

`LessonPage.test.ts` and `model/loadBalancer.test.ts`.
