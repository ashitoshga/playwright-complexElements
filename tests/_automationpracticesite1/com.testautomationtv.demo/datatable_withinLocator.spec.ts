import { test, expect, Page, Locator } from '@playwright/test';

test.beforeEach('Open the landing page', async( { page })=>{
    await page.goto('https://demo.testautomationtv.com/practice');
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({hasText:cardName});
    const  checkboxesRadiosCard = practiceCard('Playwright within() locator', page);
    //Open the card
    await checkboxesRadiosCard.click();
    await expect(page).toHaveURL(/within-locator/);
});

test.only('1. Table — the third cell of every row', async({ page })=>{
    //Without a parent, getByRole('cell').nth(2) is the third cell of the whole table. Scoped with within(), it is the third cell of each row.

    //Find fruits in each cell
    const fruitsTable = page.getByRole('table', {name:'Fruit baskets'});

    //Find rows by name and then cell
    const rows = (basket:string)=>fruitsTable.getByRole('row', {name:basket});
    await expect(rows('Basket A').getByRole('cell', {name:'Apple'})).toBeVisible();

    //Find a single cell
    await expect(fruitsTable.getByRole('columnheader').nth(2)).toHaveText('Fruit');
    await expect(fruitsTable.getByRole('cell').nth(2)).toHaveText('Apple');

    //Using within==>the third cell of each row
    //<child/innerLocator> within (parent)
    const thirdCol = page.getByRole('cell').nth(2).within(fruitsTable.getByRole('row'))
    await expect(thirdCol).toHaveText(['Apple', 'Banana', 'Cherry']);
    //NOTE:: build the inner locator from page

    //const thirdCol = fruitsTable.getByRole('cell').nth(2).within(fruitsTable.getByRole('row'))    //this is incorrect
    //Because table.getByRole('cell').nth(2).within(table.getByRole('row')) matches nothing. 
    //The inner locator(child) already contains the table, and within() then searches for that inside each row, where no table exists.


    //using a helper function to find the cells
    //first find the columnheader then its index and return the whole table with the col index
    async function columnCells (tableLocator:Locator, columnName:string){
        const headers = await page.getByRole('columnheader').allInnerTexts();
        const index = headers.findIndex(h=>h.trim() === columnName);
        if(index === -1){
            throw new Error ('No column is found');        }
        else{
            return tableLocator.locator(`tbody tr td:nth-child(${index+1})`);
        }
        
    };
    await expect(await columnCells(fruitsTable, 'Fruit')).toHaveText(['Apple', 'Banana', 'Cherry']);
    await expect(await columnCells(fruitsTable, 'Season')).toHaveText(['Autumn', 'Summer', 'Summer']);
    await expect(await columnCells(fruitsTable, 'Basket')).toHaveText(['Basket A', 'Basket B', 'Basket C']);
});

test.only('improved testcase 3. Products — the same item in two lists', async( {page})=>{
    console.log(await page.locator('body').ariaSnapshot());
    const cartResult = page.locator('[data-testid="cart-result"]');
    const addToCartBtn = (regionName:string, productName:string)=>
                            page.getByRole('region', {name:regionName})
                            .getByRole('listitem').filter({hasText:productName})
                            .getByRole('button', {name:'Add to cart'});
//getByRole('region', { name: 'Featured' }).getByRole('listitem', { name: 'Product 1' }).getByRole('button', { name: 'Add to cart' })
    const cases = [
                   ['Featured', 'Product 1'],
                   ['Featured', 'Product 2'],
                   ['Clearance', 'Product 1'],
                   ['Clearance', 'Product 2'],
                ];

    for(const [regionName, productName] of cases){
        await addToCartBtn(regionName, productName).click();
        await expect(cartResult).toHaveText(`Added: ${productName} (${regionName})`);
    }
});

//within()
//child.within(parent) returns a locator for the elements matched by child that sit inside any element matched by parent.
//With within() the inner locator can be defined once and reused against different parents

test('3. Products — the same item in two lists', async( {page} )=>{
    //"Product 2" appears in both lists, so filtering list items by text finds two. 
    //Compare within(), filter() and plain chaining to pick the one you want.

    //Two ways to click the Add to cart in Featured:
    const featuredList = page.locator('[data-testid="featured-list"]');
    const clearanceList = page.locator('[data-testid="clearance-list"]');
    const cartResult = page.locator('[data-testid="cart-result"]');

    //By within()==> First find the child(common) then the parent(container)
    const addToCartBtn = page.getByRole('button', {name:'ADD TO CART'});        //Do not use this, works only because role names match case-insensitively. 
                                                                                //Use the real text Add to cart.
    await addToCartBtn.nth(0).within(featuredList).click();
    await expect(cartResult).toHaveText('Added: Product 1 (Featured)');

    //By Chaining and filtering==> start from the parent and go down
    await clearanceList.getByRole('listitem').filter({hasText:'Product 1'}).getByRole('button', {name:'Add to cart'}).click();
    await expect(cartResult).toHaveText('Added: Product 1 (Clearance)');
    await clearanceList.getByRole('listitem').filter({hasText:'Product 2'}).getByRole('button', {name:'Add to cart'}).click();
    await expect(cartResult).toHaveText('Added: Product 2 (Clearance)');
});

test.only('2. Dialogs — one Save button, three places using within method', async({ page })=>{
    //Every dialog has a Save button, so getByRole('button', { name: 'Save' }) alone matches three elements. 
    // Scope it to the dialog you mean.
    const sectionCard = page.locator('[data-testid="dialog-section"]');
    const dialogCard = (cardName:string)=>sectionCard.getByRole('dialog').filter({hasText:cardName});
    const saveBtn = page.getByRole('button', {name: 'Save'});
    
    //default states:
    await expect(dialogCard('Settings').getByRole('button', { name: 'Save' })).toBeVisible();
    await expect(saveBtn).toHaveCount(3);
    await expect(sectionCard.getByRole('status')).toHaveText('Nothing saved yet.');

    //Settings Save btn click
    await saveBtn.within(dialogCard('Settings')).click();                           //Using within method
    await dialogCard('Settings').getByRole('button', { name: 'Save' }).click();     //Another way to click()
    await expect(sectionCard.getByRole('status')).toHaveText('Saved: Settings');

    //Profile Save btn click
    await saveBtn.within(dialogCard('Profile')).click();
    await expect(sectionCard.getByRole('status')).toHaveText('Saved: Profile');

    //Billing Save btn click
    await saveBtn.within(dialogCard('Billing')).click();
    await expect(sectionCard.getByRole('status')).toHaveText('Saved: Billing');    
});

