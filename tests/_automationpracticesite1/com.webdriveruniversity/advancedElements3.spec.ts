import { test, expect, Page } from '@playwright/test';

test.beforeEach('Open the URL', async({ page })=>{
    await page.goto('https://webdriveruniversity.com/index.html');
});

test('test5: TO DO LIST', async({ page })=>{
    await page.locator('.section-title').filter({hasText:'TO DO LIST'}).click();
    const newPgPromise = page.waitForEvent('popup');
    const newPg = await newPgPromise;
    await expect(newPg).toHaveURL(/To-Do-List/);

    const container = newPg.locator('#container').filter({has: newPg.getByRole('heading', {name:'TO-DO LIST'})});
    const listItems = container.locator('li');
    const items = newPg.locator('#container li');
    await expect(listItems).toHaveText(['Go to potion class', 'Buy new robes', 'Practice magic']);
    await expect(listItems).toHaveCount(3);

    //mark one task to complete
    await completeTask('Go to potion class');
    
    //delete the completed task from the list
    await deleteItem('Go to potion class');

    //add a new to do
    await addNewTask('Test-1');

    async function deleteItem( itemName:string ){
    await listItems.getByText(itemName).locator('.fa-trash').click();
    await expect(items).toHaveCount(await items.count()-1);
    };

    async function completeTask( taskName:string ){
    await expect(listItems.getByText(taskName)).not.toHaveClass(/completed/);
    await listItems.getByText(taskName).click();
    await expect(listItems.getByText(taskName)).toHaveClass(/completed/);
    };

    async function addNewTask( taskName:string ){
    await newPg.locator('#plus-icon').click();
    await newPg.getByPlaceholder('Add new todo').fill(taskName);
    await newPg.getByPlaceholder('Add new todo').press("Enter");
    await expect(items.last()).toHaveText(taskName);
    await expect(listItems).toHaveCount(await items.count());
    };

    });

test('test4: Action Move & Click', async({ page })=>{
    await page.locator('.section-title').filter({hasText:'BUTTON CLICKS'}).click();
    const newPgPromise = page.waitForEvent('popup');
    const newPg = await newPgPromise;
    
    await expect(newPg).toHaveURL(/Click-Buttons/);

    const section = newPg.locator('.thumbnail').filter({has: newPg.getByRole('heading', {name:'Action Move & Click'})});
    const modal = newPg.locator('#myModalMoveClick');
    await section.locator('#button3').click();

    await expect(modal.locator('.modal-title')).toHaveText('Well done! the Action Move & Click can become very useful!');
    await expect(modal.locator('.modal-body')).toContainText('Advanced user interactions (API) has been developed to enable you to perform more complex interactions');
    await modal.getByRole('button', {name:'Close'}).click();
});

test('test3: JS click', async( { page })=>{
    await page.locator('.section-title').filter({hasText:'BUTTON CLICKS'}).click();
    const newPgPromise = page.waitForEvent('popup');
    const newPg = await newPgPromise;
    
    await expect(newPg).toHaveURL(/Click-Buttons/);

    const section = newPg.locator('.thumbnail').filter({has: newPg.getByRole('heading', {name:'JavaScript Click'})});
    const modal = newPg.locator('#myModalJSClick');
    await section.locator('#button2').click();

    await expect(modal.locator('.modal-title')).toHaveText('It’s that Easy!! Well I think it is.....');
    await expect(modal.locator('.modal-body')).toContainText('We can use JavaScript code if all else fails!');
    await modal.getByRole('button', {name:'Close'}).click();

});

test('test2: WebElement click', async( { page })=>{
    
    const [newPg] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('.section-title').filter({hasText:'BUTTON CLICKS'}).click()
    ])
    await expect(newPg).toHaveURL(/Click-Buttons/);

    // the section: the .thumbnail that contains this heading
    const section = newPg.locator('.thumbnail').filter({has: newPg.getByRole('heading', { name: 'WebElement Click' })});
    const modal = newPg.locator('#myModalClick');

    // modal is hidden before the click
    await expect(modal).toBeHidden();

    // click, scoped to the section
    await section.locator('#button1').click();

    // modal content (chain down, no filter)
    await expect(modal).toBeVisible();
    await expect(modal.locator('.modal-title')).toHaveText('Congratulations!');
    await expect(modal.locator('.modal-body')).toContainText('Well done for successfully using the click() method!');

    // close it
    await modal.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(modal).toBeHidden();
});



test('testcase:1 - contactUs', async({page})=>{
    const REQUIRED_ERROR = 'Error: all fields are required';
    const EMAIL_ERROR = 'Error: Invalid email address';
    const contactDetails = [
        {placeholder: 'First Name', value:'John_new'},
        {placeholder: 'Last Name', value:'Doe_new'},
        {placeholder: 'Email Address', value:'JohnDoe_new@abc.com'},
        {placeholder: 'Comments', value:'Comments_new'},
    ]
    const validData = {
    'First Name': 'John',
    'Last Name': 'Doe',
    'Email Address': 'johnDoe@abc.com',
    'Comments': 'Test',
    };

    async function openContactPg(page: Page){
        const popupPromise = page.waitForEvent('popup');
        await page.locator('.section-title').filter({hasText:'CONTACT US'}).click();
        return await popupPromise;
    };

    async function fillForm(contactPg:Page, data: Record<string, string>, skip?:string){
        for(const [placeholder, value] of Object.entries(data)){
            if(placeholder===skip) continue;
            await contactPg.getByPlaceholder(placeholder).fill(value);
        }
    };
    
    await test.step('empty form shows both error msg', async()=>{
       // await submitButton().click();
        const contactPg = await openContactPg(page);
        await expect(contactPg).toHaveURL(/Contact-Us\/contactus\.html/);
        await contactPg.locator('#form_buttons').getByRole('button', {name:'SUBMIT'}).click();
        await expect(contactPg.getByText(REQUIRED_ERROR)).toBeVisible();
        await expect(contactPg.getByText(EMAIL_ERROR)).toBeVisible();
        await contactPg.getByRole('link', {name:'Try Again'}).click();
    });

      // Loop: creates 4 tests, one for each field left empty
      for(const missingField of Object.keys(validData)){
        await test.step(`missing "${missingField}" shows the reqd error`, async({})=>{
        const contactPg = await openContactPg(page);
        await fillForm(contactPg, validData, missingField);
        await contactPg.locator('#form_buttons').getByRole('button', {name:'SUBMIT'}).click();
        await expect(contactPg.getByText(REQUIRED_ERROR)).toBeVisible();
        
        if(missingField === 'Email Address'){
            await expect(contactPg.getByText(EMAIL_ERROR)).toBeVisible();
        };
        });
    
    };

    await test.step('fill valid details and get success msg', async()=>{
        const contactPg = await openContactPg(page);
        await expect(contactPg).toHaveURL(/Contact-Us\/contactus\.html/);
        for(const field of contactDetails){
            await contactPg.getByPlaceholder(field.placeholder).fill(field.value);
        };
        await contactPg.locator('#form_buttons').getByRole('button', {name:'SUBMIT'}).click();
        await expect(contactPg.getByText('Thank You for your Message!')).toBeVisible();
    });

});

