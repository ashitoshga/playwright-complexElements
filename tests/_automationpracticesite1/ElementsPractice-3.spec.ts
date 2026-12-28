import { test, expect} from '@playwright/test';
//import { timeStamp } from 'console';

test('find hidden element', async({ page })=>{
    const hiddenEle = page.locator('').filter({ visible: false });
    await expect(hiddenEle).toHaveCount(1);
});

test.describe('1.66 update features', ()=>{
    test.skip(({browserName}) => browserName !== 'chromium','skip recording if browser is other than Chrome');
    test('record mp4', async({ page, browserName })=>{
    //rrrawait page.screencast.start({ path: '\test-data-downloads\record'});
    await page.goto('https://www.google.com');
    await page.screencast.start({ path:'\test-data-downloads\record.mp4', size: { width: 1280, height: 800 }, onFrame: ({data, timestamp, viewportWidth, viewportHeight}) => {
        console.log(`frame size ${data.length} (${viewportWidth}*${viewportHeight}) at ${timestamp}`);
    }});
    await page.screencast.stop();
});
});


test('Switch and Focus on multi tabs', async({page, context})=>{
    //Open a new tab manually and switch to parent tab

    //Use context.pages() to get all the opened tabs/pages
    //Use indecies to switch: context.pages()[*].bringToFront();
    //Or using variable 
    //const pagesCount = context.pages(); then pagesCount[*].bringToFront();

    await page.goto('https://www.google.com');
    const newTab = await context.newPage();        //Opens a new Tab //Always use await with .newPage()
    const pages = context.pages();
    await pages[1].goto('https://www.playwright.dev')
    await context.pages()[0].bringToFront();
    //await pages[0].bringToFront();
    await expect(page.getByTitle('Search')).toBeVisible();
    await newTab.close();
    await page.close();
})


    //1.66
    //Enable Visible Matching for a Browser Context
test('Switch to a new winodw', async({page, browser})=>{
    await page.goto('https://www.google.com');
    const newWinContext = await browser.newContext(
        {
            locateOnlyVisible: true,
        },
    );     //Opens a new Win

    const newWindow = newWinContext.newPage();  
    //If await is not used with .newPage() 
    //then everytime we need to use (await newWindow).<action> 
    // like (await.newWindow).close()
    await (await newWindow).goto('https://www.playwright.dev');

    //Another window-2
    const newWinow2 = await browser.newPage();
    await newWinow2.goto('https://suitecrm.com/');

    //get all opened windows and switch them using index and variables
    //const countWin = await 
    
    (await newWindow).bringToFront();
    await page.bringToFront();
    await expect(page.getByTitle('Search')).toBeVisible();
    await newWinow2.bringToFront();

    (await newWindow).close();
    await newWinow2.close();
    await page.close();
})

test.only('test', async({page})=>{
    await page.goto('https://www.google.com');
})