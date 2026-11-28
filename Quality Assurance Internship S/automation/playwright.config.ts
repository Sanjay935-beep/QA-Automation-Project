
import { defineConfig, devices } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const envPath = path.resolve(__dirname, '.env');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');

  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();

    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...values] = trimmed.split('=');

      if (key && values.length > 0) {
        process.env[key.trim()] = values.join('=')
          .trim()
          .replace(/^["']|["']$/g, '');
      }
    }
  }
}

export default defineConfig({
  timeout: 45000,

  expect: {
    timeout: 10000,
  },

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: '../evidence/reports/playwright-html-report',
      open: 'never',
    }],
    ['json', {
      outputFile: '../evidence/reports/playwright-results.json',
    }],
  ],

  use: {
    baseURL: 'https://automationexercise.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      testDir: './ui-tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testDir: './ui-tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testDir: './ui-tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'api',
      testDir: './api-tests',
      testMatch: '**/*.spec.ts',
    },
    {
      name: 'hybrid',
      testDir: './hybrid-tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
