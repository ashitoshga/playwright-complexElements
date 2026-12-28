import { test, expect } from '@playwright/test';

test('search Playwright on Google and open official site', async ({ page }) => {
  // Open Google search page
  await page.goto('https://www.google.com');

  // Close any Chrome install popup if it appears
  const chromeDialogButton = page.locator('button:has-text("Do not use Chrome"), button:has-text("No thanks")');
  if (await chromeDialogButton.isVisible()) {
    await chromeDialogButton.click();
  }

  // Wait for the search input to be visible and search for Playwright
  const searchInput = page.locator('input[name="q"]');
  await expect(searchInput).toBeVisible();
  await searchInput.fill('Playwright');

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
    page.keyboard.press('Enter'),
  ]);

  // Verify results contain the official Playwright website
  const playwrightResult = page.locator('a[href*="playwright.dev"]').first();
  await expect(playwrightResult).toBeVisible();

  // Open the official Playwright webpage
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
    playwrightResult.click(),
  ]);

  // Verify that the Playwright site opens successfully
  await expect(page).toHaveURL(/playwright.dev/);
  await expect(page).toHaveTitle(/Playwright/);
});
