/** Svelte action that keeps an overflowing diagram centred in its local scroll region. */
export function centerScroll(node: HTMLElement): { destroy: () => void } {
  const centre = () => {
    node.scrollLeft = Math.max(0, (node.scrollWidth - node.clientWidth) / 2);
  };
  const observer = new ResizeObserver(centre);
  observer.observe(node);
  centre();
  return { destroy: () => observer.disconnect() };
}
