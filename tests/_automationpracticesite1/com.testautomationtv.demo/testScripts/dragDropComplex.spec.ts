import { test, expect } from '@playwright/test'

test.only('dragDown complex test', async({ page })=>{
    await page.goto('https://demo.testautomationtv.com/drag-drop');
    const availableList = page.getByRole('list', {name:'Available days list'});
     const selectedList = page.getByRole('list', {name:'Selected days list'});

    //locator().dragTo() is not working 
    // await mondayItem.dragTo(selectedList);
    //await page.locator('[data-testid="monday"]').dragTo(page.locator('#selected-days'));


    //Mouse events also not working
    const mondayItem = availableList.getByRole('listitem').filter({hasText:'Monday'});
    //await availableList.getByRole('listitem').filter({hasText:'Monday'}).dragTo(selectedList);
    //const mondayItem = page.locator('[data-testid="monday"]')
    const targetArea = page.locator('#selected-days');
    //availableList.getByRole('listitem').filter({ hasText: 'Monday' });
    // await mondayItem.highlight();
    // await mondayItem.hover();
    // await page.mouse.down();
    // await targetArea.hover();
    // await targetArea.hover();
    // await page.mouse.up();

    //Using keyboard actions
    await mondayItem.focus();
    await mondayItem.press('Enter');
    await targetArea.focus();
    await page.keyboard.press('Enter');

    await expect(selectedList.getByRole('listitem').filter({hasText:'Monday'})).toBeVisible();
})