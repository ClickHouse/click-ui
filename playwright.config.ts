import { defineConfig, devices } from '@playwright/test';

// With VISUAL_STORYBOOK_DIR set, the tests run against a built Storybook
// (`yarn storybook:build`) in that folder, served as static files. A story
// then loads a few bundled files instead of many modules from the dev server,
// so each test is faster. CI uses this mode.
const storybookDir = process.env.VISUAL_STORYBOOK_DIR;

const webServer = {
  command: storybookDir
    ? `python3 -m http.server 6006 --bind 127.0.0.1 --directory "${storybookDir}"`
    : 'yarn storybook',
  url: 'http://localhost:6006',
  reuseExistingServer: !process.env.CI,
  timeout: 120000,
  // The static server writes a line for each request.
  stderr: storybookDir ? ('ignore' as const) : ('pipe' as const),
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: 'list',

  use: {
    baseURL: 'http://localhost:6006',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer,
});
