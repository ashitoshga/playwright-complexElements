import{test, expect} from '@playwright/test';

test.only('Asserts that a DOM element has a certain attribute or property.', async({page})=>{
    await page.goto('https://practice.expandtesting.com/assertions/should-have');
    
    //Regular expressions:

    //Create a reg expression that will pass when 'selected' class is found
    //class="btn active selected dark-mode"

    //Reg expression created: /(^|\s)selected(\s|$)/
    //(^|\s)-->
    //^ : The beginning of the string (handles when selected is the very first or only class).
    //\s : A whitespace space character (handles when other classes come before it).
    //(\s|$)-->
    //\s : A whitespace space character (handles when more classes follow it).
    //$ : The end of the string (handles when selected is the very last or only class).

    //If only (/selected/) is used then it checks for a partial text match.
    //class="unselected-item" will fail ❌ (Contains the letters 'selected', but is not the class 'selected')
    // class="selectedButton" will fail ❌

    //btn1 should have 'class' 
    const btn1Ele = page.getByRole('button', {name:'Click Me'});
    await expect(btn1Ele).toHaveClass(/(^|\c)class/);
    await expect(btn1Ele).toContainClass('btn-outline-primary');

    //await expect(btn1Ele).toHaveAttribute('class', /class1/);
    //Using regExpression to ignore remaining class values

    //btn2 should have 'text'
    const btn2Ele = page.getByRole('button', {name:'Button 2'});
    await expect(btn2Ele).toHaveText(/Button/);

    //div1 should have 'css'
    const div1Ele = page.locator('#div1');
    await expect(div1Ele).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(div1Ele).toHaveCSS('background-color', 'rgb(77, 148, 255)');
    //If you aren't sure what numbers the browser engine generates, 
    //await expect(targetDiv).toHaveCSS('background-color', '#4d94ff'), 
    // test will fail. The browser engine computes styles down to their base values before exposing them to the test runner layer.
    // run your test once with a deliberate wrong value (like 'failing-value'). 
    // Playwright's terminal log will print out the exact RGB string configuration it received from the live DOM model
    // .black → rgb(0, 0, 0)white → rgb(255, 255, 255)#4d94ff → rgb(77, 148, 255)

    //'ua1' should have 'length'
    //Use page.locator().all to get all list itmes then
    //Use .toHaveLength()
    //.count() used for single elment and .length for locator().all()
    const list = page.locator('#ul1>li');
    const listAllItems = await list.all();
    const getCount = await list.count();
    console.log('count is' +getCount);
    expect(listAllItems).toHaveLength(3);
})