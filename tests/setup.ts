import '@testing-library/jest-dom/vitest';

const ignore = () => undefined;

// jsdom has no matchMedia or ResizeObserver. Threlte and the theme store use them.
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: ignore,
    removeEventListener: ignore,
    addListener: ignore,
    removeListener: ignore,
    dispatchEvent: () => false,
  }) satisfies MediaQueryList;

window.ResizeObserver ??= class {
  observe = ignore;
  unobserve = ignore;
  disconnect = ignore;
};

// No GPU in tests: answer "no context" quietly instead of logging "not implemented".
HTMLCanvasElement.prototype.getContext = () => null;
