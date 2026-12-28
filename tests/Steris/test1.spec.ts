import {Page, test, expect} from '@playwright/test';

test('Basic test', async ({ page }) => {
  await page.goto('https://shop.steris.com');
  const title = await page.title();
  expect(title).toBe('STERIS Healthcare Products & Services | Infection Prevention & Surgical Solutions');
});