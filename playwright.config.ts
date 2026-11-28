/**
 * End to end and accessibility tests, run against the production build in a real browser.
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 4173);
const ADDRESS = `http://localhost:${PORT}`;
const onCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: onCi,
  retries: onCi ? 1 : 0,
  reporter: onCi ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: ADDRESS, trace: 'on-first-retry' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `pnpm run build && pnpm run preview --port ${PORT} --strictPort`,
    url: ADDRESS,
    reuseExistingServer: !onCi,
  },
});
