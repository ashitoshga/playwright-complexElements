import { test, expect } from '@playwright/test';

const BASE = 'https://www.saucedemo.com/';

test.describe('Sauce Demo — Login', () => {
test.describe.configure({
    // retries: [
    //   { count: 1},
    //   { count: 2,
    //     condition: /worker process exited unexpectedly/,
    //   },
    // ],
    retries: 1
})
//Enable Visible Matching for a Test File
test.use({locateOnlyVisible: true});    //1.66

  test('valid user can login', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.inventory_list, .inventory_container')).toBeVisible();
  });

  test('invalid user sees error', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#user-name', 'invalid_user');
    await page.fill('#password', 'wrong_password');
    await page.click('#login-button');
    const err = page.locator('[data-test="error"], .error-message-container');
    await expect(err).toBeVisible();
    await expect(err).toContainText(/Epic sadface|Username and password do not match/i);
  });

});
