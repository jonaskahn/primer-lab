<!--
@component
The product mark, a red quarter circle, followed by the name.
-->
<script lang="ts"></script>

<span class="brand">
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 22V2a20 20 0 0 1 20 20Z" />
  </svg>
  Primer Lab
</span>

<style>
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-right: var(--space-4);
    font-size: 20px;
    font-weight: 500;
  }

  path {
    fill: var(--color-action);
  }
</style>
