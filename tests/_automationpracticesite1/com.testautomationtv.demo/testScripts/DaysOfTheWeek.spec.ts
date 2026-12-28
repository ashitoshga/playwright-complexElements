import { test, expect } from '@playwright/test';
import { DragAndDrop } from '../pages/DaysOfTheWeek';
import { HelperClass } from '../helpers/helper';

test.describe('DragAndDrop Testcases', async()=>{
    let dragAndDropObj: DragAndDrop;
    let helperClassObj: HelperClass;

test.beforeEach(async({page})=>{
    dragAndDropObj = new DragAndDrop(page);
    helperClassObj = new HelperClass(page);
    await helperClassObj.openCard('Drag & drop', 'drag-drop');
})

test('dragAndDrop testcase-1', async({ page })=>{
    expect(dragAndDropObj.availableCountMethod()).toHaveLength(6);
    expect(dragAndDropObj.selectedCountMethod()).toHaveLength(0);
});

test.only('dragAndDrop testcase-2', async({ page })=>{
    await dragAndDropObj.dragAndDropItem('Monday');
    await page.waitForTimeout(5000);
    await dragAndDropObj.dragAndDropItem('Wednesday');
    expect(dragAndDropObj.availableCountMethod()).toBe(5);
    expect(dragAndDropObj.selectedCountMethod()).toBe(1);
});

})