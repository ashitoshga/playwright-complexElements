import{ test, expect} from '@playwright/test'


test('toggle button', async({ page })=>{
    await page.goto('https://ultimateqa.com/complicated-page');
    // await page.locator('#A_toggle').click();
    // const msg = page.locator('.et_pb_toggle_content');
    // await expect(msg).toContainText('Inside of toggle');

    //Incorrect assertion as The text "Inside of toggle" is already in the DOM 
    //it's just hidden via display: none. 
    // textContent doesn't care about CSS at all; 
    // it reads the raw text node regardless of whether the browser is rendering it on screen. 
    // So assertion is technically true both before and after the click, 
    // which is exactly why commenting out .click() doesn't break the test

    //Correct assertion for visibility:hidden, display:none or opactity:0
    const toggleContent = page.locator('.et_pb_toggle_content');
    await expect(toggleContent).toBeHidden();
    await page.locator('#A_toggle').click(); 
    await expect(toggleContent).toBeVisible();
    await expect(toggleContent).toContainText('Inside of toggle');
});

