import { test, chromium, firefox } from '@playwright/test';

test('Launch Edge for RedBus and verify title & URL', async () => {
  // Launch Edge via Chromium channel
  const browser = await chromium.launch({channel:"msedge",headless:false})
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.redbus.in');
  await page.waitForTimeout(1000)
  console.log(await page.title())
  console.log(page.url())
 
  
});

test('Launch Firefox for Flipkart and verify title & URL', async () => {
  const browser = await firefox.launch({headless:false});
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.flipkart.com');
  await page.waitForTimeout(1000)
  console.log(await page.title())
  console.log(page.url())

  
});