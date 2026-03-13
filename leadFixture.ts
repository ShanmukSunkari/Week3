import { test as base, chromium, Page } from '@playwright/test';

// Custom fixture that launches Edge (Chromium channel) and provides a Page instance.
// The browser is closed automatically after each test (teardown).
export const test = base.extend<{ page: Page }>({
  page: async ({}, use) => {
    const browser = await chromium.launch({ channel: 'msedge', headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await use(page);
    await browser.close();
  },
});