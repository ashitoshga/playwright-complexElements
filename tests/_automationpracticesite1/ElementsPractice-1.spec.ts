import{test, expect, chromium} from '@playwright/test'

test.describe('Testcases', () =>{

    test.describe.configure({retries:2});

test.beforeEach(async ({page})=>{
    await page.route('**/*{doubleclick,googleads,adservice}**', test=>{
        test.abort();
    })
})

//Handle  a new tab, a new window

test.only('Open a new tab by clicking on a button', async ({page, context})=>{

    await page.goto('https://practice-automation.com/window-operations/');

    //create a new page event before clicking and opening a new tab
    //New tab and New window are treated as a new 'page' object withing the same browser context
    //Use page.waitForEvent('page') to capture this

    const newTabPromise = context.waitForEvent('page');

    //Open a new Tab
    await page.getByRole('button', {name:'New Tab'}).click()

    //Imp and mandtory to await for the event to be captured
    const newTab = await newTabPromise;    //Wait for the new page object to resolve
    //await newTab.waitForLoadState();

    //using soft assertion to contiue the test execution
    await expect.soft(newTab).toHaveURL('https://automatenow.io');

    //Importatn use the 'await' before expect to wait for the text to be visible
    const newTabTitle = newTab.getByRole('heading', {level:2 , name: 'Learning'});
    await expect(newTabTitle).toBeVisible();
    await expect(newTabTitle).toHaveText('Start learning');
    //await newTab.close();
    //Open the AI tutorial
    await newTab.getByAltText('AI tutorials').click();
    const AItitle = newTab.getByRole('heading', {level:2, name:'Get started with AI'});
    await expect(AItitle).toBeVisible();

    //Open a new window by going back to parent window
    const newContext = context. waitForEvent('page');
    await page.getByRole('button', {name:'New Window'}).click();
    const newWindow = await newContext;
    await newWindow.waitForLoadState();
    await expect(newWindow).not.toHaveURL('https://practice-automation.com/window-operations/');
    const pgTitle = newWindow.getByRole('link', {name:'automateNow'});
    await expect(pgTitle.filter({hasText:'Home'})).toBeVisible();
    //await newWindow.close();
})

test('A new tab by click event', async ({page, context})=>{
    await page.goto('https://practice.expandtesting.com/');
    await page.getByRole('link', {name:'Multiple Windows'}).click();
    const newTabContext = await context.waitForEvent('page');
    await page.getByRole('link', {name:'Click Here'}).click();
    //this is not reqd as we have used 'await' before this step for waitForEvent()
   // const newTab = await newTabContext;
    const newTitle = newTabContext.getByRole('heading', {level:1, name:'Example of a new window page for Automation Testing Practice'})
    await expect(newTitle).toBeVisible();

})

test('Open a new Tab by a click', async ({page, context})=>{
    await page.goto('https://practice-automation.com');
    await page.getByRole('link', {name:'Window Operations'}).click();
    //await page.getByRole('button', {name:'New Tab'}).click();

    //Do not use "await" in the Promise.all([])
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button', {name:'New Tab'}).click(),
        ]);
    await newTab.waitForLoadState('domcontentloaded');
    await expect(newTab.getByRole('heading', {level:2})).toHaveText('Start learning');
});

test('iframes test', async ({page})=>{
    await page.goto('https://practice-automation.com/iframes/');
    const iframe1 = page.frameLocator('#iframe-1');
    const iframe2 = page.frameLocator('#iframe-2');
    const pgTitle1 = iframe1.getByRole('heading', {level:1, name:'Playwright'});
    await expect(pgTitle1).toBeVisible();

    //const getStartedBtn = await iframe1.getByRole('button', {name:'Get started'}).scrollIntoViewIfNeeded({timeout:5000});
    await iframe1.getByRole('link', {name:'Get started'}).click();
    const pgTitle2 = iframe1.getByRole('heading', {level:1, name:'Installation'});
    await expect(pgTitle2).toBeVisible();
    const pgTitle3 = iframe2.getByRole('heading', {level:1, name:`Selenium automates browsers. That's it!`});
    await expect(pgTitle3).toBeVisible();
    const readmoreLink = iframe2.locator('.selenium-button.selenium-ide').filter({hasText:'Read more'});
    const title = iframe2.getByText('Open source record and playback test automation for the web');
    // await title.getByRole('link', { name: 'Read more' }).click();
    await readmoreLink.click();
    //const pgTitle4 = iframe2.getByRole('heading', {level:2, name:'Selenium IDE'});
    await expect(title).toBeVisible();
})

 for(let i=0; i<2; i++){
    console.log(`running test: #${i}`);
test.only(`Form validation - DropDown and Calender #${i}`, async ({page})=>{
    await page.goto('https://practice.expandtesting.com/');
    await page.getByRole('link', {name:'Form Validation'}).click();
    const selectList = page.locator('#validationCustom04');
    await selectList.selectOption('cash on delivery');
    await expect(selectList).toHaveValue('cashondelivery');
    await selectList.selectOption('card');
    await expect(selectList).toHaveValue('card');
    })
};

test('Slider Test', async( {page} ) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
   await page.locator(`a[onclick="showSection('elements')"]`).click();
    //await page.getByText('Practice Elements').click();

    const sliderValue = page.locator('#slider-value');
    const slider = page.locator('#demo-slider');
    //const slider2 = page.locator('input[type="checkbox"]');

    expect(sliderValue).toHaveText('450');
    let counter = 450;
    for(let i=0; i<4; i++){
       // await slider.press('ArrowRight');
       counter=counter+50;
       await slider.fill(counter.toString());
       //expect(slider).toHaveText(counter.toString());
    }
    expect(sliderValue).toHaveText('650');

    //Set max/min value
    //by using evaluation method
    await slider.evaluate((node:HTMLInputElement, targetValue) => {
        node.value = targetValue;
        node.dispatchEvent(new Event('input', {bubbles:true}));
        node.dispatchEvent(new Event('input', {bubbles:true}));
        }, '210');
    //await slider.evaluate(...)-->Runs a custom JavaScript function directly inside the actual browser
    //evaluate lets you cross the border and run native code directly on the webpage DOM nodes

    //(node, targetValue) => { ... }-->Playwright automatically maps your slider locator to this first argument. 
    // It represents the raw HTML element (like <input type="range">).
    //targetValue: This receives the string '210' passed at the very end of the method

    //node.value = targetValue;
    //hanges the internal value attribute of the HTML slider directly to 210
    //Note=> Set node:HTMLInputElement in the slider.evaluate(...)

    //node.dispatchEvent(new Event('input', { bubbles: true }));-->Creates and triggers a live browser event called 'input'
    //{ bubbles: true }: Ensures the event travels up through the HTML document structure so the framework's event listeners can hear it.

    //, ...'210');-->Playwright safely forwards this string directly into the targetValue variable inside the browser script.

})

test('Clicking on Tabs', async ({ page }) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    //this locator is failing because <a> link does not have 'href' attribute hence playwright
    //await page.getByRole('link', {name:'Practice Elements'}).click();

    //await page.locator('text=Practice Elements').click();
    //await page.locator('a', {hasText:'Practice Elements'}).click();
    //await page.locator('#mobile-menu').getByText('Practice Elements').click();
    await page.getByRole('button', {name:'Start Practicing Elements'}).click();
    await page.getByRole('button', {name:'Shipping'}).click();
   
    //Uniquely identifying the element using visibility as true or setting the css class:not(.hidden)
    //const tabText = page.locator('.tab-content').filter({visible:true});
    const tabText = page.locator('.tab-content:not(.hidden)')
    expect(tabText).toHaveText('Shipping information and estimated delivery times.');
})

test.only('checkbox test', async ({page})=>{
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.getByRole('button', {name:'Start Practicing Elements'}).click();
    const radiobtn1 = page.getByRole('radio', {name:'otHer'});
    const radiobtn2 = page.getByRole('radio', {name:'Female'});
    const radiobtn3 = page.getByRole('radio', {name:'Male', exact:true});
    const checkStatus = await radiobtn1.isChecked();
    await radiobtn1.setChecked(false);//Other
    await radiobtn3.setChecked(false);//Male-->check by default
    await radiobtn2.setChecked(true);//Female
    // if(checkStatus != true){
    //     await radiobtn1.check();
    //     radiobtn1.waitFor({state:'visible'});
    //     await radiobtn2.check();
    //     radiobtn2.waitFor({state:'visible'});
    //     await radiobtn3.check();
    //     radiobtn3.waitFor({state:'visible'});
    // }
        console.log(checkStatus);
})

test("Test JS delays", async ({page})=>{
    await page.goto('https://practice-automation.com/javascript-delays/');
    const timer = page.locator('#delay');
    await page.getByRole('button', {name:'Start'}).click();
    await expect(timer.getByText('Liftoff!')).toBeVisible({timeout:15000});
})



//WIP---need to set network speed 10 mbps to check the spinner visibility hidden
    test.only('Spinner test using custom network speed of 40kbps', async ({})=>{
            const browser = await chromium.launch();
            const context = await browser.newContext();
            const page = await context.newPage();

              // 10 Mbps in bytes per second (10 * 10^6 / 8)
            //const downloadSpeed = 1250000;
            // 40 kbit/s converted to bytes/sec
            const targetDownloadBytes = (40 * 1000) / 8; // 5000 bytes/sec
            const targetUploadBytes = (40 * 1000) / 8;   // 5000 bytes/sec

            // Create and attach a CDP session for network emulation
            const client = await context.newCDPSession(page);
            await client.send('Network.enable');
            await client.send('Network.emulateNetworkConditions', {
                offline: false,
                downloadThroughput: targetDownloadBytes,
                uploadThroughput: targetUploadBytes,
                latency: 100 // artificial latency in ms
            });
        await page.goto('https://practice-automation.com/');
        await page.waitForURL('https://practice-automation.com', {waitUntil:"load"});
        //await page.waitForNavigation('https://practice-automation.com');
        await page.getByRole('link', {name:'Spinner'}).click();
        const spinnerEle = page.locator('.spinner.spinner-hidden');
        expect(spinnerEle).toBeHidden();
    })


    })