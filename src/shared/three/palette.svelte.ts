/**
 * Scene colours, read from the CSS tokens so that 3D and HTML never disagree.
 */
import { theme } from '$shared/theme/theme.svelte';

export interface ScenePalette {
  top: string;
  left: string;
  right: string;
  wire: string;
  action: string;
  shadow: string;
  shadowStrength: number;
}

/** Reads the palette from an element, falling back to the paper values when CSS is absent. */
export function readPalette(element: Element): ScenePalette {
  const styles = getComputedStyle(element);
  const read = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
  return {
    top: read('--color-block-top', '#fffdf9'),
    left: read('--color-block-left', '#d5cebf'),
    right: read('--color-block-right', '#b8b0a0'),
    wire: read('--color-wire', '#9a9487'),
    action: read('--color-action', '#b81d17'),
    shadow: read('--color-shadow', '#1a1815'),
    shadowStrength: Number(read('--shadow-strength', '0.09')),
  };
}

/** The palette of the active theme. Use inside `$derived` so it updates on theme change. */
export function currentPalette(): ScenePalette {
  void theme.current;
  return readPalette(document.documentElement);
}
