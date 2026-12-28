import {test, expect} from '@playwright/test';

test('Window Handle Test', async ({ page }) => {
    // Navigate to the initial page
    await page.goto('https://qaplayground.dev/apps/popup/');

    // Click the button that opens a new window
    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.click('#login') // Assuming the button has id 'openWindow'
    ]);

    // Verify the new window has opened and check its URL
    await expect(newPage).toHaveURL('https://qaplayground.dev/apps/popup/popup');

    // Perform actions in the new window
    const buttonLabel = newPage.locator('//*[@id="wrapper"]/button');
    await expect(buttonLabel).toHaveText('Submit');

    // Close the new window
    await buttonLabel.click();

    // Switch back to the original page and verify its title
    await expect(page).toHaveTitle('Test PopUp');
});