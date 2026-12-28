import{test, expect} from '@playwright/test';

test.only('Asserts that a particular value is truthy or falsy', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/assertions/should-be');

    //btn2 is 'visible'
    const btn1 = page.getByTestId('btn1');
    console.log(await btn1.isVisible());
    //getByRole('button', {name:'Click Me'});
    await expect(btn1).not.toBeHidden();
    expect(btn1).toBeTruthy();

    //btn is 'hidden'
    //Difference between .toBeHidden() and .not.toBeVisible()
    //.toBeHiddent() used when the element is Hidden under CSS or any other element
    //.not.toBeVisible() used when the element is completely removed/disappeared from the DOM
    const btn2 = page.getByRole('button', {name:'hidden Click Me'});
    await expect(btn2).toBeHidden();
    expect(btn2).toBeTruthy();

    //ul1-->Only second item should be hidden
    const listItems = page.locator('#ul1 li');
    const listItemsAll = await page.locator('#ul1 li').all();
    const getCount = await listItems.count();

    for(let i=0; i<getCount; i++){
        console.log(await listItems.nth(i).textContent());  
    }

    for(const item of listItemsAll){
        console.log(await item.innerText());
    }
    const visibleItems = ['first', 'third'];
    const hiddenitems = ['second'];
    for (const item of visibleItems){
    await expect(listItems.filter({hasText:item})).toBeVisible();
    }
    for (const item in hiddenitems){
    await expect(listItems.filter({hasText:item})).toBeHidden();
    }

    //ul2-->All items should be hidden
    const listItems2 = page.locator('#ul2 li');
    const allItems = await listItems2.all();
    for (const item of allItems){
    await expect(item).toBeHidden();
    }
})

test.only('Test checkbox is checked', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/assertions/should-be');
    //Check 'cb1' is checked
    //This is just displayed text, not working
    const cb1 = page.locator('input[name="vehicle1"]');
    await expect(cb1).toBeChecked();

    //Check 'cb2' is unchecked--Two ways to check:
    //1. await page.locator('..').check();
    //2. await page.check('<locator>);

    const cb2 = page.locator('input[value="Car"]');
    await page.check('input[value="Car"]');
    await cb2.setChecked(false);
    await expect(cb2).not.toBeChecked();

    //check btn3 Enabled
    expect(await page.getByTestId('btn3')).toBeVisible();
    const btn3 = await page.locator('[data-test-id="btn3"]');
    await expect(btn3).toBeEnabled();
    //check btn4 Disabled
    const btn4 = await page.locator('[data-test-id="btn4"]');
    await expect(btn4).toBeDisabled();
})

test.only('Test Increast Or Decrease values', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/assertions/should-be');
    //Check 'cb1' is checked
    const formControl = await page.locator('#a_number');
    expect(formControl).toHaveValue('8');
    expect(formControl).toBeEditable();
    await formControl.fill('5');
    expect(formControl).toHaveValue('5');
    await formControl.fill('100');
    expect(formControl).toHaveValue('100');
})

test.only('Check text values in div elements', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/assertions/should-exist');
    //check div1 Exist
    const div1 = await page.locator('#div1');
    await expect(div1).toBeAttached()
    const div1_1 = await page.getByText('A simple div');
    await expect(div1_1).toHaveId('div1');

    //check div has a value
    await page.goto('https://practice.expandtesting.com/assertions/should-include');
    //const divValue = await page.locator('.card-body').filter({has:page.getByRole('heading', {level:6})});
    const divValue = await page.getByRole('heading', {level:6});
    expect(divValue).toHaveText('input1');
    
    //.toHaveValue() to be used only be used on form input elements 
    // (such as <input>, <textarea>, or <select>).
    //Since headings and <div> elements do not have a form value attribute, 
    //Playwright explicitly throws the error: Error: Not an input element.
    //expect(divValue).toHaveValue('input1');

    const divValue2 = await page.locator('#div1');
    await expect(divValue2).toHaveText('This is our address ...');
})

test.only('Shadow element', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/shadowdom');
    const Btn = page.getByRole('button', {name:`Here's a basic button example.`});
    await expect(Btn).toBeVisible();

    //Shadow Btn element
    const shadowEle = page.locator('#shadow-host');
    const shadowBtn = shadowEle.getByRole('button', {name:'This button is inside a Shadow DOM.'});
    await expect(shadowBtn).toBeVisible();
    await shadowBtn.hover();
})