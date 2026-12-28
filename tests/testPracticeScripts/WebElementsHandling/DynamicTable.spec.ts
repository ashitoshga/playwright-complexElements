import{test, expect} from '@playwright/test';

test('Dynamic Table Handling Test', async ({ page }) => {
    //test.setTimeout(60000); // 60 seconds for this specific test

    // Navigate to the dynamic table example page
    //await page.goto('https://www.w3schools.com/howto/howto_js_sort_table.asp');
    await page.goto('https://qaplayground.dev/apps/dynamic-table/');

    // Locate the table
    const table = page.locator('#tbody');

    // Verify the table has loaded
    await expect(table).toBeVisible();

    // Sort the table by the first column (Name)
    await page.click('th:has-text("Name")');

    // Verify the first row after sorting
    const firstRowFirstCell = table.locator('tr').nth(1).locator('td').nth(0);
    await expect(firstRowFirstCell).toHaveText('Alfreds Futterkiste');

    // Sort the table by the second column (Country)
    await page.click('th:has-text("Country")');

    // Verify the first row after sorting by Country
    const firstRowSecondCell = table.locator('tr').nth(1).locator('td').nth(1);
    await expect(firstRowSecondCell).toHaveText('Austria');
});