/**
 * Paper and night theme state. The theme is applied as `data-theme` on the root element,
 * which switches the CSS tokens. The attribute is set before `theme.current` changes, so
 * anything reacting to the store reads the new CSS values.
 */
import { loadJson, saveJson } from '$shared/storage/storage';

export type Theme = 'paper' | 'night';

const isTheme = (value: unknown): value is Theme => value === 'paper' || value === 'night';

/** Picks the saved theme, or follows the system preference when nothing valid is saved. */
export function resolveTheme(saved: unknown, prefersNight: boolean): Theme {
  if (isTheme(saved)) return saved;
  return prefersNight ? 'night' : 'paper';
}

class ThemeStore {
  current = $state<Theme>('paper');

  /** Applies the saved or preferred theme. Call once before mounting the app. */
  init(): void {
    const saved = loadJson<Theme | null>('theme', null, isTheme);
    const prefersNight = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    this.apply(resolveTheme(saved, prefersNight));
  }

  /** Switches between the two themes and remembers the choice. */
  toggle(): void {
    const next: Theme = this.current === 'paper' ? 'night' : 'paper';
    saveJson('theme', next);
    this.apply(next);
  }

  private apply(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    this.current = theme;
  }
}

export const theme = new ThemeStore();
