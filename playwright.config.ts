import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    timeout: 60_000,
    testDir: './tests',
    use: {
        headless: false,
        viewport: { width: 1280, height: 800 },
        actionTimeout: 10_000,
        ignoreHTTPSErrors: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'chromium', use: { browserName: 'chromium' } },
    ],
    reporter: [['list'], ['html']]
});
