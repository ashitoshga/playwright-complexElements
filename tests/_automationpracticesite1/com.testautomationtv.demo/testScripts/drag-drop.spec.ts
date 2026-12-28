import { test,expect } from '../fixtures/daysFixture';
import {allDays, CARDS } from '../test-data-download/days';

//Initially, all 7 days are available and none are selected.
//testcase-1: Default state--> Available Days count is 7 and Selected Days count is 0

//Dragging Monday moves it to selected.
//testcase-2: drag and drop item

//Reset puts everything back.
//testcase03: reset all the dragged items back to the available list

//test.describe.configure({mode:'serial'});
test.describe('3 DragDrop testcases', async()=>{
    const day = allDays[0];      //refactoring test data into the days.ts

test.beforeEach('Open the card', async({practiceHomePg})=>{
    //await practiceHomePg.openCard('Drag & drop', /drag-drop/);        //refactoring test data into the days.ts
    await practiceHomePg.openCard(CARDS.DragDropPage.title, CARDS.DragDropPage.expectedURL);
})

test('Default state: verify available list items and selected list items', async({ practiceHomePg, dragDropPg })=>{
    expect(dragDropPg.availableDaysCount()).toHaveCount(allDays.length); //Note using normal method
    expect(dragDropPg.selectedDaysCount).toHaveCount(0);    //Note using a getter method
});

test('drag a day from available list to the selected', async({ dragDropPg })=>{
    await dragDropPg.dragDayToSelected('Monday');   //TypeScript catch typos like dragDay('Munday') at compile time!
    //because of export type Day from days.ts
    
    expect(dragDropPg.availableDaysCount()).toHaveCount(allDays.length - 1);
    expect(dragDropPg.selectedDaysCount).toHaveCount(1);
    await expect(dragDropPg.selectedDaysCount.filter({hasText:day})).toBeVisible();
});

test('reset all the dragged items back to the available list', async({ dragDropPg })=>{
    await dragDropPg.dragDayToSelected(day);
    await dragDropPg.resetAllDays();
    expect(await dragDropPg.availableDays()).toBe(allDays.length);
    expect(dragDropPg.selectedDaysCount).toHaveCount(0);
});

});