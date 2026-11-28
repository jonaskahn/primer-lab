<!--
@component
Queue length and health of every server, in words and as a bar.
-->
<script lang="ts">
  import Meter from '$shared/ui/Meter.svelte';
  import type { ServerState } from '../model/loadBalancer';

  interface Props {
    servers: ServerState[];
  }

  let { servers }: Props = $props();
</script>

<ul>
  {#each servers as server (server.name)}
    <li>
      <span>Server {server.name}</span>
      <Meter value={server.load} />
      <span class="status">{server.status}</span>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr) 112px;
    align-items: center;
    gap: var(--space-3);
  }

  .status {
    font-weight: 500;
    text-align: right;
  }
</style>
