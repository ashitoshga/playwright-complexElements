import {test, expect, chromium} from '@playwright/test';

test.describe('Testcases', () =>{
test.beforeAll(async ({page})=>{
    await page.route('**/*{doubleclick,googleads,adservice}**', test=>{
        test.abort();
    })
})

//1. Go to Signup section → 2. Fill form → 3. Submit → 4. Verify success message
test('TestCase-1: Register User', async ({ page }) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    //Using escape character to avoid single quotes issue with the signup text
    //await page.locator('a[onclick="showSection(\'signup\')"]').click();

    //using string literals (`....`) to avoid escaping single quotes
    await page.locator(`a[onclick="showSection('signup')"]`).click();
    await page.locator('#reg-name').fill('John');
    await page.locator('#reg-email').fill('john.doe@example.com');
    await page.locator('#reg-password').fill('John');

    //Ensure that brower alert dialog is captured before clicking the submit button
    //Ensure use 'await' to avoid race condition between dialog and click event
    page.on('dialog', async dialog1 => {
        console.log('dialog message is:', dialog1.message());
        expect(dialog1.message()).toContain('Registration successful');
        await dialog1.accept();
    });
    await page.getByRole('button', { name : 'Create Account'}).click();
});

//1. Go to Login → 2. Enter admin / admin → 3. Click Login → 4. Verify welcome message
test('Test Case 2: Login with valid credentials', async ({page}) =>{
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('login')"]`).click();
    await page.locator('#login-username').fill('admin');
    await page.locator ('#login-password').fill('admin')
    await page.getByRole('button', {name:'Login'}).click();
    expect(page.locator('#login-message')).toContainText('Login successful!');
    const heading = page.getByRole('heading', { name: 'Featured Products'});
    await expect(heading).toBeVisible();
    });

    //Drag items from left panel to right drop zone
test('Test Case 3: Drag & Drop', async ({page})=>{
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();

    const sourceDraggableItemsList = page.locator('#drag-source>div>*');
    const sourceDraggableItemsListCount = await sourceDraggableItemsList.count();
    console.log('Source Items count is '+sourceDraggableItemsListCount);
    const sourceItems = await sourceDraggableItemsList.all()
    const targetDropArea = page.locator('#drop-target');
    const targetDropItemsList = page.locator('#dropped-items>div');
       for (const item of sourceItems)
        {
            const itemText = await item.innerText();
            item.dragTo(targetDropArea);
            await expect(targetDropArea).toContainText(itemText);
        }   

    //Another way to use for loop and the counter.
    //optimise the loop and removed hard wait
    //Used counter to assert before the next item is dropped
    //    for (let i = 0; i < sourceItems.length; i++)
    //     {
    //         await sourceItems[i].dragTo(targetDropArea);
    //         const expectedAfterDrop = i+1;
    //         await expect(targetDropItemsList).toHaveCount(expectedAfterDrop);
    //     } 
    
    console.log('Dropped Items count is '+ await targetDropItemsList.count());
    expect(targetDropItemsList).toHaveCount(3);  
    expect(targetDropItemsList).toHaveText(['Laptop', 'Mouse', 'Keyboard']);


    //Without using any loop manual drag-drop
    // const sourceItem1 = page.getByText('Laptop');
    // const sourceItem2 = page.getByText('Mouse');
    // const sourceItem3 = page.getByText('Keyboard');
    // const targetDrop = page.locator('#drop-target');
    // const targetDropItems = page.locator('#dropped-items>div');
    // await sourceItem1.dragTo(targetDrop);
    // await targetDrop.waitFor({ state: 'visible' });
    // await sourceItem2.dragTo(targetDrop);
    // await targetDrop.waitFor({ state: 'visible' });
    // await sourceItem3.dragTo(targetDrop);
    // const itemCount = await targetDropItems.count();
    // console.log(itemCount);
    // expect(targetDropItems).toHaveCount(3);
    // expect(targetDropItems).toContainText(['Laptop', 'Mouse', 'Keyboard']);

    })

    //Click all popup buttons and switch between tabs
test.only('Test Case 4.1: Handle Popups & Tabs--JS Alert', async ({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();

    

    //JavaScript alert popup
    page.on('dialog', async jsAlertDialog => {
    const alertText = jsAlertDialog.message();
    expect(alertText).toContain('This is a standard JavaScript alert popup');
    await jsAlertDialog.accept();

    })
    await page.getByRole('button', {name : 'JS Alert'}).click();
});

test.only('Test Case 4.2: Handle Popups & Tabs--JS Confirm', async ({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();
    //JS Confirm--accept flow
    page.on('dialog', async jsConfirmAlert => {
    const alertText = jsConfirmAlert.message();
    if (alertText.includes('Are you sure'))
        {
        expect(alertText).toContain('Are you sure');
        await jsConfirmAlert.accept();
    }else if (alertText.includes('You clicked OK'))
        {
        expect(alertText).toContain('You clicked OK');
        await jsConfirmAlert.accept();

    }
    await page.getByRole('button', {name:'JS Confirm'}).click();
   
     })

     })


test.only('Test Case 4.3: Handle Popups & Tabs--JS Confirm', async ({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();
    // //Cancel flow
    page.on('dialog', async jsConfirmAlert2 => {
    const alertText3 = jsConfirmAlert2.message();
    if (alertText3.includes('Are you sure')) {
    expect(alertText3).toContain('Are you sure');
    await jsConfirmAlert2.dismiss();
    }else if (alertText3.includes('You clicked Cancel')) {
    const alertText4 = jsConfirmAlert2.message();
    expect(alertText4).toContain('You clicked Cancel');
    await jsConfirmAlert2.accept();
        }
     })
    await page.getByRole('button', {name:'JS Confirm'}).click();
    })

test.only('Test Case 4.4: Handle Popups & Tabs--JS Prompt', async ({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();

    //JS Prompt
    page.on('dialog', async jsPrompt => {
        const alertText = jsPrompt.message();
        if (alertText.includes('What is your name')) {
        expect(alertText).toContain('What is your name');
        //There is no alert.type() method instead type directly inside the passing parameter
        //await jsPrompt.type('Ashitosh Gajare');
        await jsPrompt.accept('Ashitosh Gajare');
        }
 
        else if (alertText.includes('Hello Ashitosh Gajare')){
        expect(alertText).toContain('Hello Ashitosh Gajare');
        await jsPrompt.accept();
        }
    })
     await page.getByRole('button', {name:'JS Prompt'}).click();
    })

test.only('Test Case 4.5: Handle Popups & Tabs--Beautiful Modal', async ({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('elements')"]`).click();

    //Rule of thumb
    //Use page.on('dialog'): Only for native browser popups generated by JavaScript functions like alert(), confirm(), or prompt()
    //These completely freeze the browser screen and cannot be inspected using DevTools.

    //For any modal designed with modern frameworks (Bootstrap, Tailwind, Material UI). 
    //right-click and inspect these elements using your browser's Developer Tools.
    await page.getByRole('button', {name : 'Beautiful Modal'}).click();
    const alertText =  page.getByRole('heading', {name:'Success!'});
    expect(alertText).toContainText('Success!');

    //Never use '>' parent-child relation. Replace the strict child operators (>) with a simple <space> separator. 
    //A space tells Playwright to search for the <p> tag anywhere inside the modal container
    expect(page.locator('#demo-modal p')).toContainText('This modal was triggered by the button above.')
    //Or use page.getByText().toBeVisible();
    expect(page.locator('#demo-modal').getByText('his modal was triggered by the button above.')).toBeVisible();
    await page.getByRole('button', {name:'Close Modal'}).click();
     })

    //Filter products, add multiple items, verify cart count
test.only('Test Case 5: Add products to cart', async({page}) => {
    await page.goto('https://www.way2automation.com/automationpracticesite1.html');
    await page.waitForURL('https://www.way2automation.com/automationpracticesite1.html');
    await page.locator(`a[onclick="showSection('products')"]`).click();

    //First uncheck all the items category
    const getallCheckboxes = page.locator('input.category-filter');
    const countCheckboxes = await getallCheckboxes.count();
    console.log(countCheckboxes);
    const checkboxesList = await getallCheckboxes.all();
    for(const checkbox of checkboxesList){
        const isChecked = await checkbox.isChecked();
        if(isChecked === true)
        {
            await checkbox.uncheck();
        }
    }

    //Filter by item 
    const itemJeans =  page.getByLabel('Jeans');
    const isChecked = await itemJeans.isChecked();
    if (isChecked != true){
        await itemJeans.check();
    }

    //Silder
    //filter by sliding to the value and then add item to the cart
    //reset all the checkbox to be unchecked first

        for(const checkbox of checkboxesList){
        const isChecked = await checkbox.isChecked();
        if(isChecked === true)
        {
            await checkbox.uncheck();
        }
    }

    //verify no items displayed for the price range below $28
    const sliderValue = page.locator('#price-value');
    const slider = page.locator('#price-slider');
    expect (sliderValue).toBeVisible();
    await slider.fill('28');
    expect(sliderValue).toHaveText('28');

    //shortening the locator code:
    //console.log(await page.locator('#products-grid').locator('.product-card').count());
    //Always wait for the first element to be visible before the final count
    const countProducts = page.locator('#products-grid .product-card');
    countProducts.waitFor();
    console.log(await countProducts.count());
    expect(countProducts).toHaveCount(0);
    expect(countProducts).toBeHidden();

    //buy t-shirt item of price $29
    await slider.fill('29');
    const products = page. locator('#products-grid');
    const itemName = products.filter({hasText:'Blue Premium T-Shirt'});
    await itemName.getByRole('button', {name:'Add to Cart'}).click();

    //Verify no of items in the cart
    const cartCount = page.locator('#cart-count');  
    expect(cartCount).toHaveText('1');
    await page.locator('.fa-shopping-cart').click();
    //verify total
    expect(page.locator('#cart-total')).toHaveText('$29');

    page.on('dialog', async (checkoutDialog) => {
     const msg = checkoutDialog.message();
     expect(msg).toContain('Thank you');
     checkoutDialog.accept();
    });

    await page.getByRole('button', {name:'Proceed to Checkout'}).click();

    //delete the cart item and verify empty cart
    await itemName.getByRole('button', {name:'Add to Cart'}).click();
    
    await page.locator('.fa-shopping-cart').click();
    const cartItems = page.locator('#cart-items').filter({hasText:'Blue Premium T-Shirt'});
    expect(cartItems.locator('.font-semibold')).toHaveText('$29')
    const deleteBtn = cartItems.locator('.fa-solid.fa-trash');
    //deleteBtn.waitFor(2000);
    await deleteBtn.click();
    const cartItems1 = page.locator('#cart-items');
    expect(cartItems1).toContainText('Your cart is empty');
    await page.locator('.fa-solid.fa-xmark').click();

    })

    test.only('modal popups', async ({page})=>{
        await page.goto('https://practice-automation.com/modals/');

        //Use page.on('dialog' async dia =>{}) when you can locate the div or any other elements
        //It is used when native browser pop up is opened
        //here we can locate the element and these dialogs are div element:

        await page.getByRole('button', {name:'Simple Modal'}).click();
        const getModalDialog = page.locator('#pum_popup_title_1318');
        const getDialogMsg = page.locator('#popmake-1318');
        expect(getModalDialog.getByText('Simple Modal')).toBeVisible();
        //Get direct text from page.getByText();
        expect(page.getByText('Hi, I’m a simple modal.')).toBeVisible();

        //target child paragraph--not to be used
        const modal = page.locator('#popmake-1318', { hasText: 'Hi, I’m a simple modal.' });
        await expect(modal).toBeVisible();
        //locate via hierachy--not to be used
        const modalText = page.locator('#popmake-1318').locator('p');
        await expect(modalText).toHaveText('Hi, I’m a simple modal.');
        //Web first assertin=on--using child--not to be used
        expect(getDialogMsg.filter({hasText:'Hi, I’m a simple modal.'})).toBeVisible();
        await page.getByRole('button', {name:'Close'}).click();


        //Modal form pop up
        await page.getByRole('button', {name:'Form Modal'}).click();
        await page.getByRole('textbox', {name:'Name'}).fill('Test');
        await page.getByRole('textbox', {name:'Email'}).fill('test@test.com');
        await page.locator('#contact-form-comment-g1051-message').fill('test message');
        await page.getByRole('button', {name:'Submit'}).click();
        const confirmMsg = page.locator('#contact-form-1051');
        expect(confirmMsg).toContainText('Thank you for your response.');

        //In Playwright, innerText() does not have built-in auto-waiting for text state changes. 
        // You should always use expect().toHaveText()-->strict text(use carefully) or expect().toContainText() 
        // because WebFirst assertions automatically retry for up to 5 seconds waiting for the network/DOM to catch up.
        //Not recommended to use .innerText()

        const msgResponse = await page.getByRole('heading', {level:4}).innerText();
        expect(msgResponse).toContain('Thank you for your response.');
        await page.getByRole('button', {name:'Close'}).click();
    })

    test.only('Close Advertisement', async ({page})=>{
        await page.goto('https://practice-automation.com/');
        await page.getByRole('link', {name:'Ads'}).click();
        const adContainer = page.locator('#popmake-1272');
        //expect(adContainer).toBeVisible
        expect(adContainer).toContainText('I am an ad.');
        await page.getByRole('button', {name:'Close'}).click();
    })

    test.only('acoordion test - Click to show more', async ({page})=>{
        await page.goto('https://practice-automation.com/');
        await page.getByRole('link', {name:'Accordions'}).click();
        const summaryEle = page.locator('.wp-block-coblocks-accordion-item__title');
        expect(summaryEle).toContainText('Click to see more');
        await summaryEle.click();
        expect(page.locator('.wp-block-coblocks-accordion-item__content')).toHaveText('This is an accordion item.');
    })

})
