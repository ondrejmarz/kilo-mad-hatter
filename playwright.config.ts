import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.pw.ts',
  use: {
    channel: 'chrome',
    baseURL: 'http://127.0.0.1:43197',
    locale: 'cs-CZ',
    viewport: { width: 320, height: 700 },
    isMobile: true,
    hasTouch: true,
  },
})
