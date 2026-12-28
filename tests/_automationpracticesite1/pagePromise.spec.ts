import{test, expect, Response, Page} from '@playwright/test';

//const newPg = context.waitForEvent('page'); -->creates a new page object

//const newTab : Promise<Page> = pagePromise; -->this will not work because 
//we're not awaiting and assigning new page object value and then type as Promise

//const newTab : Promise<Page> = await pagePromise; -->this will not work because 
//we're assigning new page object value to variable of Promise type
//we're using await to wait for the new obj

//const newTab : Page = await pagePromise; -->this will work because 
//we're assigning new pg object of type Page to the variable

//const newTab = await pagePromise; -->this will work because 
//we're directly assing new page object to the variable


test('Void Promise test', async ({page})=>{
    //Promise<void> (Performs an action, returns no data)
    await page.goto('https://www.google.com');
    
    //.fill() method requires a locator and the value to fill
    const fillPromise : Promise <void> = page.fill('#APjFqb', 'playwright_2');
    await fillPromise;
    //Using a single line of code and different .fill() method
    await page.locator('#APjFqb').fill('playwright_1');
})

//Need to add Response in the import statement
test('Response Promise test', async ({page})=>{
    //Promise<Response | null> (Returns network data)
    
    //Need to add "Response" in the Import statement
    const res : Promise <Response | null> = page.goto('https://www.google.com');
    const response = await res; 
    console.log(response?.status());
})

test('String Promise test', async ({page})=>{
    //Promise<string> (Extracts text data)
    await page.goto('https://www.google.com');
    
    const textPromise : Promise <string> = page.locator('.HeJfy').innerText();
    const text = await textPromise;
    console.log('text is:'+text);
})

    //Need to add "Page" in the Import statement
test('Page Promise test', async ({page,context})=>{
    //Promise<Page> (Returns a new window context)
    // Resolves into a completely new Page object instance

    await page.goto('https://practice-automation.com/window-operations/');
    await page.getByRole('button', {name:'New Tab'}).click();
    const pagePromise = context.waitForEvent('page');
    const newTab : Promise<Page> = pagePromise;
    await expect.soft(await newTab).toHaveURL('https://automatenow.io');
})
