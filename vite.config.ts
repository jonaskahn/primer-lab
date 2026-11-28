/**
 * Vite build and Vitest configuration. Relative asset paths plus hash routing let `dist/` run
 * from any static host or sub folder. three.js loads lazily in its own chunk, which is why the
 * chunk size warning limit is raised.
 */
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  base: './',
  plugins: [svelte(), svelteTesting()],
  resolve: {
    alias: {
      $shared: fromRoot('./src/shared'),
      $features: fromRoot('./src/features'),
    },
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['tests/setup.ts'],
    include: ['src/**/*.test.ts'],
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,svelte}'],
      exclude: ['src/**/*.test.ts', 'src/main.ts', 'src/**/*.d.ts'],
      thresholds: {
        'src/**/model/**': { statements: 90, branches: 80, functions: 90, lines: 90 },
      },
    },
  },
});
