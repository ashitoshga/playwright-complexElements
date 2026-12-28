import{test, expect, Response, Page} from '@playwright/test';

test('Calender date test', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/form-validation');
    //malformed value in the fill() method if date format is different than YYYY-DD-MM
    await page.locator('input[type="date"]').fill('1988-12-12');
});

test('Add and Remove elements', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/add-remove-elements');
    const addElementBtn = page.getByRole('button', {name:'Add Element'});
    const deleteBtn = page.locator('#elements .added-manually');

    //initially deleteBtn count should be zero
    await expect(deleteBtn).toHaveCount(0);

    //add delete btn 3 times
    for(let i=0; i<3; i++){
        await addElementBtn.click();
    }

    //after adding check the count, it should be 3
    await expect(deleteBtn).toHaveCount(3);

    //remove added delete btns
    for(let i=0; i<3; i++){
        await deleteBtn.first().click();
    }

    //after deleting check the count, it should be 0
    await expect(deleteBtn).toHaveCount(0);
})

test('Autofill Input Text field', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/autocomplete');
    //Check heading of the page using hasText filter in the locator
    const element = page.locator('#core');
    const heading = element.locator('div .container', {hasText:'Autocomplete page for Automation Testing Practice'});
    await expect(heading).toContainText('Autocomplete');
    const textBox = page.locator('#country');
    await textBox.fill('New');
    // const getList = page.locator('#countryautocomplete-list');
    // console.log(await getList.innerText());
    // let arrayList:string = await getList.innerText();
    // if(arrayList.includes('New Zealand')){
    //     await textBox.fill('New Zealand');
    //     await page.getByRole('button', {name:'Submit'}).click();
    // }
    // await expect(page.locator('#result')).toHaveText('You selected: New Zealand');



    //More robust way-->The previous one relies on treating the entire autocomplete dropdown as a single block of text (innerText) 
    // and manually typing the country name back into the box.
    //robust approach is to interact with the actual element in the dropdown list that appears after you type.

    //Locate the container element holding the auto suggestion items
    const autoCompleteList = page.locator('#countryautocomplete-list');
    //Create a new locator that Target the specific item "New Zealand" within that list
    //This locator looks for a <div> inside the list that contains the exact text
    const targetCountry = autoCompleteList.locator('div', {hasText:'New Zealand'});
    if(await targetCountry.isVisible()){
    // Click the actual element in the list instead of re-typing it
        await targetCountry.click();
        await page.getByRole('button', {name:'Submit'}).click();
        await expect(page.locator('#result')).toHaveText('You selected: New Zealand');
    } else{
        throw new Error('New Zealand was not found in the autocomplete list');
    }
})

//Handle popups
//pop-ups that opens up a new window/page should be handled 
//using page.waitForEvent('popup')
    test.step('login', async ({})=>{
})
test('Handle modal pop-ups', async({page})=>{

    await page.goto('https://demoqa.com/modal-dialogs');
    await page.getByRole('button', {name:'Small modal'}).click();
    await page.locator('#closeSmallModal').filter({hasText:'Close'}).click();
    //await page.getByRole('button', {name:'Close'}).click();
})

test('Context Menu - RightClick', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/context-menu');
    page.on('dialog', async rightclickEvent =>{
        const msg = rightclickEvent.message();
        expect(msg).toContain('You selected a context menu');
        await rightclickEvent.accept();
    })
    await page.locator('#hot-spot').click({button:'right'});
})

test('Hover the text', async({page})=>{
    await page.goto('https://practice.expandtesting.com/hovers');
    const profileCards = page.locator('.figure');
    const profileCardsAll = await profileCards.all();
    let i=1;
    for(const card of profileCardsAll){
        const expectedUrl = `https://practice.expandtesting.com/users/${i}`;
        await card.hover();
        await card.getByRole('link', {name:'View profile'}).click();
        await page.waitForURL(expectedUrl, {waitUntil:'load', timeout:25000});
        console.log(`https://practice.expandtesting.com/users/`+[i]);
        await page.goBack({timeout:25000});
        i++;
    }
})

test('Hover test2', async({page})=>{
    await page.goto('https://demo.suiteondemand.com/index.php?action=Login&module=Users');
    await page.locator('#user_name').fill('will')
    await page.locator('#username_password').fill('will')
    await page.getByRole('button', {name: 'Log In'}).click();
    await page.locator('#with-label').hover();
    await page.getByRole('menuitem', {name:'Logout'}).click();
    ///await page.locator('#logout_link .utilsLink').click()
    //await page.getByRole('link', {name:'logout'}).click();
    //await page.getByText('Logout').click();
    //await page.locator('#logout_link').click();
})

//This page offers examples of tracking events that can be used on a website to monitor user behavior.
//It is designed to help users practice and understand how these events work, 
// and use this information to optimize their website's performance.
test('Track events on the webpage', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/google-tracking-events');
    const flashMsg = page.locator('#flash');
    //const msgTxt = await flashMsg.innerText();
    // console.log(msgTxt);

    //page_view event: This event is fired whenever a page loads on your website.
    //You can track when a user views a page on your website using the page_view event. 
    // This can help you understand how many users are visiting your site 
    // and which pages they are most interested in. 
    // You can also use additional parameters to track the user's demographics and behavior.
    await expect(flashMsg).toHaveText('The page_view tracking event was triggered successfully!');

    //click() event: This event is fired whenever a user clicks on a link or a button on your website
    //Click events can be used to track when a user clicks on a link, button, or other interactive element on your website. 
    // The click event is triggered when the user clicks on the element, 
    // and you can specify additional parameters such as the event_category 
    // and event_label to help you analyze the data.
    await page.getByRole('button', {name:'Click Me'}).click();
    const msg = await page.getByRole('alert').innerText();
    console.log(msg);
    expect(msg).toContain('The click tracking event was triggered successfully!');

    //submit() event: This event is fired whenever a user submits a form on your website.
    await page.getByRole('button', {name:'Submit'}).click();
    await flashMsg.waitFor({state:'visible'});
    expect(flashMsg).toHaveText('The submit tracking event was triggered successfully!');

    //conversion event: This event is fired whenever a user completes a conversion goal on your website.
    await page.getByRole('button', {name:'Complete Conversion'}).click();
    await flashMsg.waitFor({state:'visible'});
    expect(flashMsg).toHaveText('The conversion tracking event was triggered successfully!');

    //scroll() event: This event is fired whenever a user scrolls on your website.
    const scrollableEle = page.locator('#scrollable-div');
    await scrollableEle.scrollIntoViewIfNeeded();
    await scrollableEle.evaluate((ele)=>{
        //hard scroll
        //ele.scrollTop = ele.scrollHeight;

        //real-world user scroll:
        ele.scrollTo({
            top : ele.scrollHeight,
            behavior : 'smooth'
        })
    });

    //hardcoded value to scroll---Avoid this instead use ele.scrollTo() or ele.scrollTop()
    //await page.locator('#scrollable-div').evaluate(ele=>ele.scrollTo(100,10000));

    //Trying to scroll page to the top but not needed
    // await flashMsg.evaluate((ele)=>{
    //     //ele.scrollTop = 0;
    //           ele.scrollTo({
    //         top : 0,
    //         behavior : 'smooth'
    //     })
    // })
 await expect(flashMsg).toHaveText('The scroll tracking event was triggered successfully!', {timeout:5000});

})


//Ad networks are highly sensitive to non-human traffic. 
// By default, Playwright launches Chromium with specific flags and properties that signal to scripts 
// that it is an automated instance.
//No need to block or close the ad in the Footer section.
test('Minimize Advertise in the Footer section', async ({page})=>{
    test.setTimeout(60000);
    await page.goto('https://practice.expandtesting.com');
    //await page.locator('#dropShadowTop').click();
    // await page.route('googleleads, googleadservice, adsbygoogle, googleleads, doubleclick', Ads =>{
    //     Ads.abort();
    // })
    
    for(let i=0; i<3; i++){
        await page.reload();
        await page.waitForTimeout(5000);
    }
})

