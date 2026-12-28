import{ test, Page, expect } from '@playwright/test';

test.beforeEach('', async( { page })=>{
    await page.goto('https://demo.testautomationtv.com/practice');
});

test('Custom Dropdown (no <select>)', async ({ page })=>{
    // This one isn't a <select> at all — 
    // it's a button (role="combobox") revealing a role="listbox" of role="option" elements, 
    // the same pattern most component-library dropdowns use. 
    // selectOption() won't work here; drive it with clicks or arrow keys instead. 
    // See the dropdown locators blog post for the full pattern.

    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({has:page.getByText(cardName)});
    const listDropDownCard = practiceCard('Lists & dropdowns', page);

    //Open the card
    await listDropDownCard.click();
    await expect(page).toHaveURL(/lists-dropdowns/);

    const labelName = page.locator('#country-trigger');
    console.log(await labelName.ariaSnapshot());        //OP- combobox " Country": Choose a country…
    await page.getByRole('combobox', {name:'Country'}).click();
    await page.getByRole('option', {name:'Germany'}).click();
    await expect(page.getByRole('combobox', {name: 'Country'})).toHaveText('Germany');

    await page.reload();
    const countryMultiBox = page.locator('[data-testid="country-trigger"]');
    const countryListbox = page.locator('[data-testid="country-listbox"]');
    await countryMultiBox.click();
    await countryListbox.getByText('Australia').click();
    await expect(page.locator('[data-testid="country-selected-value"]')).toHaveText('Australia');
})

test('List & dropdowns', async( { page })=>{
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({has:page.getByText(cardName)});
    const listDropDownCard = practiceCard('Lists & dropdowns', page);

    //Open the card
    await listDropDownCard.click();
    await expect(page).toHaveURL(/lists-dropdowns/);

    //select 'Sydney' form the dropdown
    const cityInput = page.getByLabel('Search and select a city');
    //const cityNames = page.locator('#cities-datalist options');
    await cityInput.fill('Sydney');
    await expect(cityInput).toHaveValue('Sydney');
    //await expect(cityInput).toHaveText('Sydney');
});

test('Single select dropdown', async( { page })=>{
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({has:page.getByText(cardName)});
    const listDropDownCard = practiceCard('Lists & dropdowns', page);
    //Open the card
    await listDropDownCard.click();
    await expect(page).toHaveURL(/lists-dropdowns/);

    //select a color from the list
    await page.locator('#favorite-color').selectOption('Yellow');   //locating by ID
    await expect(page.locator('#favorite-color')).toHaveValue('yellow');
    await page.reload();
    await page.getByLabel('Select your favorite color').selectOption({label:'Orange'});     //locating by label 
    await expect(page.locator('#favorite-color')).toHaveValue('orange');

    //Negative test, check if disabled color option is enabled for selection
    await expect(page.locator('#favorite-color option[value="deprecated"]')).toBeDisabled();
});

test('Multi-select listbox', async( { page })=>{
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({has:page.getByText(cardName)});
    const listDropDownCard = practiceCard('Lists & dropdowns', page);
    //Open the card
    await listDropDownCard.click();
    await expect(page).toHaveURL(/lists-dropdowns/);

    //select multi-options from the list
    await page.getByLabel('Select programming languages').selectOption([{label:'JavaScript'}, {label:'Java'}, {label:'Python'}, ]);
    await expect(page.getByLabel('Select programming languages')).toHaveValues(['javascript', 'python', 'java']);
    const selectedItems = await page.getByLabel('Select programming languages').locator('option:checked').allTextContents();
    expect(selectedItems).toEqual(expect.arrayContaining(['JavaScript', 'Python', 'Java']));
});