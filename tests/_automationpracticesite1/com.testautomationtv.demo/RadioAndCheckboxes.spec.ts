import{ test, Page, expect } from '@playwright/test';

test.beforeEach('', async( { page })=>{
    await page.goto('https://demo.testautomationtv.com/practice');
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({hasText:cardName});
    const  checkboxesRadiosCard = practiceCard('Checkboxes & radios', page);
    //Open the card
    await checkboxesRadiosCard.click();
    await expect(page).toHaveURL(/checkboxes-radios/);
});

test.only('Current Selections', async({page})=>{
    const labelItem = (labelName:string)=>page.locator('#selections-display .col-md-6').filter({hasText:labelName});

    //using an array of objects to store the label names and expected valuesx
    const defaults = [
        { label: 'Selected Skills:', expectedValue: 'None' },
        { label: 'Selected Plan:', expectedValue: 'None' },
        { label: 'Selected Features:', expectedValue: 'None' },
        { label: 'Newsletter:', expectedValue: 'Subscribed' }
    ];
    for(const {label, expectedValue} of defaults){
        await expect(labelItem(label)).toContainText(expectedValue);
    };

    //using an array of arrays to store the label names and expected values
    const defaults2 = [
        ['Selected Skills:', 'None'], 
        ['Selected Plan:', 'None'], 
        ['Selected Features:', 'None'], 
        ['Newsletter:', 'Subscribed']
    ];
    for(const [labelName2, expectedValue2] of defaults2){
        await expect(labelItem(labelName2)).toContainText(expectedValue2);
    };

    // const selectionsDisplay = page.locator('#selections-display');
    // const rows = selectionsDisplay.locator('.row');
    // const row =(rowName:string)=> rows.locator('.col-md-6').filter({hasText:rowName});
    // await expect(row('Selected Skills:').locator('.text-muted')).toHaveText('None');
    // await expect(row('Newsletter:')).toContainText('Subscribed');
    // await expect(row('Selected Plan:').locator('.text-muted')).toHaveText('None');
    // await expect(row('Selected Features').locator('.text-muted')).toHaveText('None');
});

test('5. Edge Cases', async({ page })=>{
    //Scroll to the bottom of the terms to enable the checkbox:
    const termsContainer = page.locator('#terms-container');
    await termsContainer.getByText('END OF TERMS - You have reached the bottom!').scrollIntoViewIfNeeded();
    await expect(page.getByRole('checkbox', {name:'I agree to the Terms and Conditions'})).not.toBeChecked();
    await page.getByRole('checkbox', {name:'I agree to the Terms and Conditions'}).check();
    await expect(page.getByRole('checkbox', {name:'I agree to the Terms and Conditions'})).toBeChecked();
    });

test('5.1 Shadow DOM Challenge', async({page})=>{
    //How to locate the element inside the shadow DOM?
    //Ancestor or close parent-->a boundary with meaning, 
    //such as a shadow host, a form, a dialog, a card, or a table. Here that is #shadow-host.
    //If it had no id, use page.locator('div').filter({ has: ... }) 
    //or a test id, but still scope at the host.

    //Shadow DOM rules:
    // Open shadow roots are pierced by CSS selectors, getByRole, getByText, getByLabel, getByPlaceholder and getByTestId.
    // XPath does not pierce shadow roots. Avoid // selectors here.
    // Closed shadow roots can’t be reached by Playwright at all. Here the root is mode="open", so it is fine.
    // No special syntax is needed. You don’t write >> shadow= or .shadowRoot. Locate it as if it were normal DOM.

     
    //const shadowEle = page.locator('.shadow-form-check');   //An internal styling class, which the component author can rename freely
    //Do not use the class here
    const shadowEle = page.locator('#shadow-host');
    const radioBtnsArray = ['Light Theme', 'Dark Theme', 'Auto Theme'];
    const radioBtn = (btnName:string)=>shadowEle.getByRole('radio', {name:btnName});

    //default state  
    await expect(radioBtn('Dark Theme')).toBeChecked();
    await expect(radioBtn('Light Theme')).not.toBeChecked();
    await expect(radioBtn('Auto Theme')).not.toBeChecked();

    for(const selected of radioBtnsArray){  
    //check one by one
    await radioBtn(selected).check();
    for(const item of radioBtnsArray){
        if(item === selected){
        await expect(radioBtn(item)).toBeChecked();
            }
    else{
        await expect(radioBtn(item)).not.toBeChecked();
            };
        }
    };
});




test('4. Dynamic Interactions', async({page})=>{
    //Checking this box will enable additional options:
    //Practice "Check and Verify" flow—check the box, then assert the new element is visible/enabled.

    const checkBox = (checkboxName:string)=>page.getByRole('checkbox', {name:checkboxName});
    const label = (labelName:string)=>page.getByLabel(labelName, {exact:true});
    const placeholder = (placeholderName:string)=>page.getByPlaceholder(placeholderName, {exact:true});
    const Btn = (btnName:string)=>page.getByRole('button', {name:btnName});
    const address = label('Shipping Address');

    await test.step('hidden by default', async()=>{
        await expect(checkBox('Enable custom shipping address')).not.toBeChecked();
        await expect(label('Shipping Address')).toBeHidden();
    });
    
    await test.step('checking the box reveals the form', async()=>{
        await checkBox('Enable custom shipping address').check();
        await expect(checkBox('Enable custom shipping address')).toBeChecked();
        await expect(label('Shipping Address')).toBeVisible();
        await expect(placeholder('Enter shipping address')).toBeVisible();
        //const address = label('Shipping Address');
        await expect(address).toHaveAttribute('placeholder', 'Enter shipping address');
    });

    await test.step('save Btn is enabled only when an address is entered', async()=>{
        await expect(Btn('Save Shipping Details')).toBeDisabled();
        await placeholder('Enter shipping address').fill('Wellington');
        await expect(Btn('Save Shipping Details')).toBeEnabled();
        await address.clear();
        await expect(Btn('Save Shipping Details')).toBeDisabled();
        await placeholder('Enter shipping address').fill('Wellington');
        await Btn('Save Shipping Details').click();
    });

    await test.step('unchecking hides the form again', async()=>{
        //Uncheck the checkbox to hide the addtiional options
        await checkBox('Enable custom shipping address').uncheck();
        await expect(checkBox('Enable custom shipping address')).not.toBeChecked();
        await expect(label('Shipping Address')).toBeHidden();
        await expect(placeholder('Enter shipping address')).toBeHidden();
        await expect(Btn('Save Shipping Details')).toBeHidden();
    });
});

test('3. Locator Challenges', async({ page })=>{
    //Properly labeled inputs for better accessibility:
    //default state:
    await expect(page.getByRole('checkbox', {name:'Receive product updates'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name:'Receive promotional offers'})).not.toBeChecked();

    await page.getByRole('checkbox', {name:'Receive product updates'}).check();
    await expect(page.getByRole('checkbox', {name:'Receive product updates'})).toBeChecked();
    await page.getByRole('checkbox', {name:'Receive promotional offers'}).check();
    await expect(page.getByRole('checkbox', {name:'Receive promotional offers'})).toBeChecked();

    //Hidden Inputs (Custom Styling)
    //Fancy checkboxes with hidden native inputs:
    // await page.getByText('Custom styled checkbox #1').check();
    // await expect(page.getByText('Custom styled checkbox #1')).toBeChecked();
    //This is working OK, other ways of locating the checkbox are failing.

    //console.log(await page.locator('#custom-checkbox-1').ariaSnapshot());   //op-->- 'checkbox " Custom styled checkbox #1"'
    const checkboxLabel = (labelName:string) => page.locator('.custom-checkbox-label').filter({hasText:labelName});
    const checkBox = (n: number) => page.getByRole('checkbox', { name: `Custom styled checkbox #${n}`});

    //default state of checkboxes
    await expect(checkBox(1)).not.toBeChecked();
    await expect(checkBox(2)).not.toBeChecked();

    await checkboxLabel('Custom styled checkbox #1').click();       //Using text to click()
    await expect(checkBox(1)).toBeChecked();
    await checkboxLabel('Custom styled checkbox #2').click();
    await expect(checkBox(2)).toBeChecked();
    
});

test('2.2 Indeterminate State', async( { page })=>{
    //The "Select All" checkbox shows a dash when only some items are selected:
    //const checkBox = (nameCheckbox:string)=>page.getByRole('checkbox', {name:nameCheckbox});
    //const checkboxSelectedCount = page.locator('#selected-count');
    const checkboxes = ['Dark Mode', 'Analytics Dashboard', 'API Access', 'Priority Support'];

    const setup = (page:Page)=>{
        //const selectAll = page.locator('#select-all-features');
        const count = page.locator('#selected-count');
        const checkbox = (checkboxName:string) => page.getByRole('checkbox', {name:checkboxName});
        const selectAll = checkbox('Select all features');
        const expectIntermediate = (value:boolean) =>
             expect.poll(() => selectAll.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(value);
        return { selectAll, count, checkbox, expectIntermediate };
    };

    await test.step('select all checks every feature', async ({})=>{
        const { selectAll, count, checkbox, expectIntermediate } = setup(page);
        await expect(count).toHaveText('0/4 selected');
        await expectIntermediate(false);
        await selectAll.check();
        await expect(count).toHaveText('4/4 selected');
        await expect(selectAll).toBeChecked();
        await expectIntermediate(false);

        for(const item of checkboxes){
            await expect(checkbox(item)).toBeChecked();
        }

    });

    await test.step('selecting some features shows indeterminate', async({})=>{
        const { count, checkbox, expectIntermediate } = setup(page);

        await page.reload();
        await checkbox('Analytics Dashboard').check();
        await expect(count).toHaveText('1/4 selected')
        await expectIntermediate(true);

         await checkbox('API Access').check();
        await expect(count).toHaveText('2/4 selected')
        await expectIntermediate(true);
    });


    await test.step('selecting all four individually checks select all', async({})=>{
        const { selectAll, count, checkbox, expectIntermediate } = setup(page);

        await page.reload();
        for(const item of checkboxes){
            await checkbox(item).check();
        }
        await expect(count).toHaveText('4/4 selected');
        await expect(selectAll).toBeChecked();
        await expectIntermediate(false);
    });

    
    await test.step('unchecking one feature makes select all indeterminate', async({})=>{
        const { selectAll, count, checkbox, expectIntermediate } = setup(page);
        await page.reload();
        await selectAll.check();
        await checkbox('Dark Mode').uncheck();
        await expect(count).toHaveText('3/4 selected');
        await expect(selectAll).not.toBeChecked();
        await expectIntermediate(true);
    });




    //default state:
    // await expect(checkboxSelectedCount).toHaveText('0/4 selected');
    // await checkBox('Select All Features').check();
    //#######How to check intermediate state of checkbox only?######

   
    //(property) HTMLInputElement.indeterminate: boolean
    //The indeterminate property of the HTMLInputElement interface returns a boolean value 
    // that indicates whether the checkbox is in the indeterminate state. 
    // For example, a "select all/deselect all" checkbox may be in the indeterminate state 
    // when some but not all of its sub-controls are checked. 
    // The indeterminate state can only be set via JavaScript and is only relevant to checkbox controls.
    


    // const isIntermediate = await checkBox('Select All Features').evaluate((el:HTMLInputElement)=>el.indeterminate);
    // console.log(isIntermediate);
    // //If select all is select then it would return the false
    // await expect(checkboxSelectedCount).toHaveText('4/4 selected');
    // await checkBox('Dark Mode').uncheck();
    // await expect(checkboxSelectedCount).toHaveText('3/4 selected');

    //  //If only one of the items is select then it would return the true
    // const isIntermediate2 = await checkBox('Select All Features').evaluate((el:HTMLInputElement)=>el.indeterminate);
    // console.log(isIntermediate2);
    // await expect.poll(() => checkBox('Select All Features').evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(true);
    // await page.reload();
    // await checkBox('Analytics Dashboard').click();
    // await expect(checkboxSelectedCount).toHaveText('1/4 selected');
    // await checkBox('API Access').click();
    // await expect(checkboxSelectedCount).toHaveText('2/4 selected');

});


test('2. State-Based Scenarios', async( { page })=>{
    //Verify Default States

    type stateTypes = {
        role: 'checkbox' | 'radio',
        name: string,
        checked: boolean,
        disabled: boolean
    }
    const states:stateTypes[] = [
        { role:'checkbox', name:'Subscribe to newsletter (checked by default)', checked:true, disabled:false},
        { role:'radio', name:'Email notifications', checked:true, disabled:false},
        { role:'checkbox', name:'Read-only checkbox (disabled)', checked:false, disabled:true},
        { role:'checkbox', name:'Read-only checkbox (disabled & checked)', checked:true, disabled:true},
        { role:'radio', name:'Disabled radio button', checked:false, disabled:true},
        { role:'radio', name:'Disabled radio button (checked)', checked:true, disabled:true},
    ];


    for (const item of states){
        //console.log(item);
        const element = page.getByRole(item.role, {name: item.name, exact: true});
        if(item.checked){
            await expect(element, `${item.name} should be checked`).toBeChecked();
        }
        else{
            await expect(element, `${item.name} should be unchecked`).not.toBeChecked();
        };
        if(item.disabled){
            await expect(element, `${item.name} should be disabled`).toBeDisabled();
        }
        else{
            await expect(element, `${item.name} should be enabled`).toBeEnabled();
        }
    };

    // expect(await page.getByRole('checkbox', {name:'Subscribe to newsletter (checked by default)'}).isChecked()).toBeTruthy();
    // expect(await page.getByRole('radio', {name:'Email notifications'}).isChecked()).toBeTruthy();

    // //Disabled States
    // expect(await page.getByRole('checkbox', {name:'Read-only checkbox (disabled)'}).isChecked()).toBeFalsy();
    // expect(await page.getByRole('checkbox', {name:'Read-only checkbox (disabled)'}).isDisabled());
    // expect(await page.getByRole('checkbox', {name:'Read-only checkbox (disabled & checked)'}).isChecked());
    // expect(await page.getByRole('checkbox', {name:'Read-only checkbox (disabled & checked)'}).isDisabled());
    // expect(await page.getByRole('radio', {name:'Disabled radio button', exact:true}).isChecked()).toBeFalsy();
    // expect(await page.getByRole('radio', {name:'Disabled radio button', exact:true}).isDisabled());
    // expect(await page.getByRole('radio', {name:'Disabled radio button (checked)'}).isChecked());
    // expect(await page.getByRole('radio', {name:'Disabled radio button (checked)'}).isDisabled());
    
});

test.only('Radio Buttons (Single-select)', async( { page })=>{

    //const plans = ['Basic', 'Pro', 'Enterprise'];
    type plans = { name: string };
    const items:plans[] = [
         { name:'Basic'},
         { name:'Pro'},
         { name:'Enterprise'},
    ];
   
    const radio = (name:string)=>page.getByRole('radio', {name});
    for (const selected of items){
         await radio(selected.name).check();
         for(const item of items){
            if(item === selected){
                await expect(radio(selected.name)).toBeChecked();
            }
            else{
                await expect(radio(item.name)).not.toBeChecked();
            }
         }
    };
   
    //select checkboxes based on text
    // await page.getByRole('radio', {name: 'Basic'}).check();
    // expect(page.getByRole('radio', {name: 'Basic'}).isChecked());
    // await page.getByRole('radio', {name: 'Pro'}).check();
    // expect(page.getByRole('radio', {name: 'Basic'})).not.toBeChecked();
    // expect(page.getByRole('radio', {name: 'Enterprise'})).not.toBeChecked();

    // await page.getByRole('radio', {name: 'Enterprise'}).setChecked(true);
    // expect(page.getByRole('radio', {name: 'Enterprise'}).isChecked());
    // await page.getByRole('radio', {name: 'Basic'}).setChecked(true);
    // expect(page.getByRole('radio', {name: 'Enterprise'})).not.toBeChecked();
});

test('Checkboxes (Multi-select)', async( { page })=>{

    //select checkboxes based on text
    const checknboxName = (checkBoxName:string)=>page.getByRole('checkbox', {name:checkBoxName});

    await checknboxName('Java').check();
    expect(checknboxName('Java')).toBeChecked();
    await checknboxName('Java').uncheck();
    expect(checknboxName('Java')).not.toBeChecked();

    await checknboxName('TypeScript').setChecked(true);
    expect(checknboxName('TypeScript')).toBeChecked();
    await checknboxName('TypeScript').setChecked(false);
    expect(checknboxName('TypeScript')).not.toBeChecked();
});