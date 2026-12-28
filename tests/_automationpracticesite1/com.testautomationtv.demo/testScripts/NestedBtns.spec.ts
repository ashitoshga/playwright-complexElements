import { test, expect } from '@playwright/test';
import { NestedPages } from '../pages/NestedBtnsPg';

test.describe('Nested Btns test', async()=>{
    let nestedPg: NestedPages;

test.beforeEach(async( {page} )=>{
    nestedPg = new NestedPages(page);
    await nestedPg.openCard();
});

  // Three buttons share the text "Hello World" at different nesting levels.
  // Each must trigger the flash message for its own level.
const cases = [
    {section: 'main div', message:'Hello world from main.'},
    {section: 'inside div', message:'Hello world from nested.'},
    {section: 'deep level', message:'Hello world from deeply nested.'},
]
for (const item of cases){
    
    //Another way to write 
    // test.only(`clicks the button in the ${item.section}`, async({ page })=>{
    //     const section = page.getByLabel(item.section);
    //     await section.getByRole('button', { name: 'Hello World' }).click();
    //     await expect(section.getByRole('alert')).toHaveText(item.message);
    // })


    test(`verify btn at each level in the ${item.section}`, async({ page })=>{
        await nestedPg.clickHelloBtn(item.section);
        await expect(nestedPg.alertMsgVerify(item.section)).toHaveText(item.message);
    })
};

    //OR another way:
    for(const {section, message} of cases){
        test(`test the ${section} of ${message}`, async( {page})=>{
        await nestedPg.clickHelloBtn(section);
        await expect(nestedPg.alertMsgVerify(section)).toHaveText(message);
        });

    }


});

//This has been moved to the NestedBtnsPg.ts page class

// test.beforeEach('Open the landing page', async( { page })=>{
//     await page.goto('https://demo.testautomationtv.com/practice');
//     const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({hasText:cardName});
//     const  checkboxesRadiosCard = practiceCard('Nested buttons', page);
//     //Open the card
//     await checkboxesRadiosCard.click();
//     await expect(page).toHaveURL(/confusing/);
// });

// test.only('Testing Nested Button Clicks', async({ page })=>{
//     //This page contains three buttons with the same text "Hello World", each nested at different levels. 
//     // Click them to see different flash messages.

//     //First button
//     const firstSection = page.getByLabel('main div');
//     await firstSection.getByRole('button', {name:'HELLO WORLD'}).click();
//     await expect(firstSection.getByRole('alert')).toHaveText('Hello world from main.');

//     //Second button
//     const secondSection = page.getByLabel('inside div');
//     await secondSection.getByRole('button', {name:'Hello World'}).click();
//     await expect(secondSection.getByRole('alert')).toHaveText('Hello world from nested.');

//     //Third button
//     const buttonSection=(sectionLabel:string)=>page.getByLabel(sectionLabel);
//     await buttonSection('deep level').getByRole('button', {name:'Hello World'}).click();
//     await expect(buttonSection('deep level').getByRole('alert')).toHaveText('Hello world from deeply nested.');
// });