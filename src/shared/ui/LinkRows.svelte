<!--
@component
A list of links separated by hairlines.
-->
<script lang="ts">
  interface Props {
    links: readonly { label: string; href: string }[];
  }

  let { links }: Props = $props();
</script>

<ul>
  {#each links as link (link.label)}
    <li><a href={link.href}>{link.label}</a></li>
  {/each}
</ul>

<style>
  ul {
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--color-line);
    list-style: none;
  }

  li {
    border-bottom: 1px solid var(--color-line);
  }

  a {
    display: flex;
    align-items: center;
    min-height: 52px;
    padding: var(--space-2) 0;
    line-height: 1.4;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 4px;
  }

  a:hover {
    text-decoration-color: currentColor;
  }
</style>
