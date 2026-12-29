import { defineConfig } from '@playwright/test';

const port = 4789;

export default defineConfig({
  testDir: 'tests/e2e',
  // GitHub's machines can be slow, so a test gets time, and there a failed one runs again.
  timeout: 90_000,
  expect: { timeout: 20_000 },
  retries: process.env.CI ? 2 : 0,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${port}` },
  webServer: {
    command: 'node tests/e2e/server.mjs',
    url: `http://localhost:${port}/sizes.html`,
    env: { FIXTURE_PORT: String(port) },
    reuseExistingServer: true,
  },
});
