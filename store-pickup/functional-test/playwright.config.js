import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env.MAGENTO_BASE_URL,
    viewport: { width: 1440, height: 1100 },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    locale: 'en-US',
    screenshot: 'off',
    trace: 'off',
  },
  projects: [
    { name: 'setup', testMatch: /global-setup\.js$/ },
    {
      name: 'docs-screenshots',
      dependencies: ['setup'],
      testMatch: /settings-config\.spec\.js$/,
      use: { storageState: '.auth/admin.json' },
    },
  ],
});
