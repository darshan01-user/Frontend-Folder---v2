import { defineConfig, devices } from '@playwright/test';
import process from 'process';

const env = ((globalThis as any).process?.env ?? {}) as Record<string, string | undefined>;

export default defineConfig({
  testDir: './app/api/records/audit/tests',
  fullyParallel: true,
  retries: env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});