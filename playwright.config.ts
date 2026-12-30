import { defineConfig, devices } from '@playwright/test';

/**
 * Browser smoke tests run against the production build (`vite preview`), not the
 * dev server. The dev server's HMR WebSocket throws an uncaught
 * "WebSocket closed without opened." page error under Playwright (Vite client),
 * which the public-route smoke checks correctly read as a page error — and the
 * built bundle is what the deploy actually serves. Run `npm run build` first
 * (the CI workflow builds before the browser smoke step). */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 3000 --strictPort',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});