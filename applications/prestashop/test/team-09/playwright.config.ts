import { defineConfig } from '@playwright/test';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';

const baseURL = 'http://127.0.0.1:39110';
export default defineConfig({
  testDir: import.meta.dirname,
  testMatch: 'team-09.spec.ts',
  workers: 1,
  outputDir: resolve(tmpdir(), 'prestashop-team-09-results'),
  use: { baseURL, launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE } },
  webServer: {
    cwd: resolve(import.meta.dirname, '../..'),
    command: 'node backend/dist/server.js',
    env: { HOST: '127.0.0.1', PORT: '39110', DATABASE_URL: ':memory:' },
    port: 39110,
    reuseExistingServer: false,
  },
});
