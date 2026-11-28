<!--
@component
Switches for the optional parts, a helper button and the trade-off of the last change.
-->
<script lang="ts">
  import Button from '$shared/ui/Button.svelte';
  import ToggleSwitch from '$shared/ui/ToggleSwitch.svelte';
  import type { PartId, Parts } from '../model/capacity';
  import { PARTS, TRADEOFF_PROMPT } from '../model/content';

  interface Props {
    parts: Parts;
    suggestion: PartId | null;
    lastChanged: PartId | null;
    ontoggle: (part: PartId) => void;
    onreset: () => void;
  }

  let { parts, suggestion, lastChanged, ontoggle, onreset }: Props = $props();

  const tradeoff = $derived(
    PARTS.find((part) => part.id === lastChanged)?.tradeoff ?? TRADEOFF_PROMPT,
  );
</script>

<div>
  {#each PARTS as part (part.id)}
    <ToggleSwitch label={part.label} checked={parts[part.id]} onchange={() => ontoggle(part.id)} />
  {/each}
</div>
<Button variant="primary" onclick={() => (suggestion ? ontoggle(suggestion) : onreset())}>
  {suggestion ? 'Add suggested part' : 'Reset the board'}
</Button>
<p aria-live="polite">{tradeoff}</p>

<style>
  p {
    min-height: 52px;
  }
</style>
