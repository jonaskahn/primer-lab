# UptimeCalculator

Source: `src/features/review/components/UptimeCalculator.svelte`

## Purpose

Combined availability of two services in sequence and in parallel.

Used by: [ReviewPage](../../pages/ReviewPage.md).  
Uses: [Panel](../shared-layout/Panel.md), [PanelSection](../shared-layout/PanelSection.md), [SegmentedControl](../shared-ui/SegmentedControl.md).

## Anatomy

A panel with two controls (99%, 99.9%, 99.99%) and two result blocks, "In sequence" and "In parallel", each with the combined uptime (38 px) and yearly downtime.

## Props

None.

## States

Both services start at 99.9%.

## Accessibility

Each result is a polite live region. The two controls have different names.

## Tests

`ReviewPage.test.ts` and the availability tests in `model/review.test.ts`.
