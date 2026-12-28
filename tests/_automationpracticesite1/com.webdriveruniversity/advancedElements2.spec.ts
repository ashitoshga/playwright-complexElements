import { test, Page, expect, selectors} from '@playwright/test';

test.beforeEach('Open the URL', async({ page })=>{
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
})

test.only('Optimized testcase-25. Shop & Checkout Flow', async({page})=>{
test.use({locateOnlyVisible: true})
    //get to the card section
    const getCard = (cardTitle: string, page:Page) => page.locator('.card').filter({has: page.getByRole('heading', {name:cardTitle})});

    // ---------- test data ----------
    const STEP_LABELS = ['1 — Products', '2 — Details', '3 — Review'];
    const cartItems = [ {name: 'Wireless Headphones', qty: 2, line: '£179.98'}, {name:'Mechanical Keyboard TKL', qty:1, line:'£129.99'}];
    const cartTotalValue = '£309.97';
    const customerDetails = { name:'Jane Doe', email:'jane@example.com', address:'123 High Street', city:'London', postcode:'SW1A 1AA'};
    const detailFields = 
    [
        { placeholder:'Jane Doe', value:customerDetails.name, error:'#checkout-name-err', errorMsg:'Full name required (first and last)'},
        { placeholder:'jane@example.com', value:customerDetails.email, error:'#checkout-email-err', errorMsg:'Valid email required'},
        { placeholder:'123 High Street', value:customerDetails.address, error:'#checkout-address-err', errorMsg:'Address is required'},
        { placeholder:'e.g. London', value:customerDetails.city, error:'#checkout-city-err', errorMsg:'City is required'},
        { placeholder:'e.g. SW1A 1AA', value:customerDetails.postcode, error:'#checkout-postcode-err', errorMsg:'Valid UK postcode required (e.g. SW1A 1AA)'},
    ]; //find the placeholder value using .getByPlaceholder(), find the error and errorMsg using locator()

    const reviewChecks = [
        {selector:'#review-name', expected:customerDetails.name},
        {selector:'#review-email', expected:customerDetails.email},
        {selector:'#review-address', expected:`${customerDetails.address}, ${customerDetails.city}, ${customerDetails.postcode}`},
        {selector:'#review-total', expected:cartTotalValue},
    ];

    // ---------- locators (declared once) ----------
    const card25 = getCard('25. Shop & Checkout Flow', page);
    const cartRows = card25.locator('#cart-items > div');
    const cartTotalLocator = card25.locator('#cart-total');
    const cartError = card25.locator('#cart-empty-error');
    const proceedBtn = card25.getByRole('button', {name: 'Proceed to Delivery' });
    const reviewOrderBtn = card25.getByRole('button', {name: 'Review Order'});
    const confirmBtn = card25.getByRole('button', {name: 'Confirm Order'});
    const startNewOrderBtn = card25.getByRole('button', {name: 'Start new Order'});
    //const addBtn = card25.getByRole('button', {name: 'Add'});     strict mode violation use product relation
    const success = card25.locator('#checkout-success');
    const checkoutstep3 = card25.locator('#checkout-step-3');
    const orderID = card25.locator('#checkout-order-id');

      // ---------- helpers to find products ----------
    const product = (name:string)=>card25.locator('.product-card-item').filter({hasText:name});

    const addProduct = async(name:string, qty:number)=>{
        //find the product/item first and store the locator 
        const item = product(name);
        //then add the qty
        await item.locator('input[type="number"]').fill(String(qty));
        await item.getByRole('button', {name:'Add'}).click();
    }

    // checks the dot, its label and that the matching panel is showing
    const expectStep = async( n: 1 | 2 | 3 )=>{
        const dot = card25.locator(`#checkout-step-dot-${n}`);
        await expect(dot).toHaveText(STEP_LABELS[n-1]);
        await expect(dot).toHaveClass(/active/);
        await expect(dot).toBeVisible();
    };

    // ---------- test ----------
    await test.step('starts on step 1 with an empty cart', async()=>{
        await expectStep(1);
        await expect(cartRows).toHaveCount(0);
    });
        
    await test.step('cannot proceed with an empty cart', async()=>{
        await expect(cartError).toBeHidden();
        await proceedBtn.click();
        await expect(cartError).toBeVisible();
        await expect(cartError).toHaveText('Add at least one item to continue.');
    });
    
    await test.step('step-1: add products', async()=>{

        for(const item of cartItems){
                await addProduct(item.name, item.qty);
        }
        // count, text and order in one assertion
        await expect(cartRows).toHaveText(
            cartItems.map(i=>`${i.name} ×${i.qty}${i.line}`)
        );
        //Create a new array using array.map()
        const cartProducts = cartItems.map(element=>`${element.name} ×${element.qty}${element.line}`);
        console.log(cartProducts);
        await expect(cartTotalLocator).toHaveText(cartTotalValue);
    });

    await test.step('step 2: required-field errors', async () => {
        await proceedBtn.click();
        await expectStep(2);
        await expect(cartError).toBeHidden();
     
        for(const field of detailFields){
            //store error locator using ID
            const error = card25.locator(field.error);
            await reviewOrderBtn.click();
            await expect(error).toBeVisible();
            await expect(error).toHaveText(field.errorMsg);
            //Fill the reqd details using .getByPlaceholder()
            await card25.getByPlaceholder(field.placeholder).fill(field.value);
            await reviewOrderBtn.click(); 
        };
    });

    await test.step('step 3: final step to review shows what was entered', async () => {
        await expectStep(3);
        for(const item of cartItems){
            await expect(card25.locator('#review-items')).toContainText(item.name);
        };
        // await expect(card25.locator('#review-name')).toHaveText(customerDetails.name);
        // await expect(card25.locator('#review-email')).toHaveText(customerDetails.email);
        // await expect(card25.locator('#review-address')).toHaveText(`${customerDetails.address}, ${customerDetails.city}, ${customerDetails.postcode}`);
        // await expect(card25.locator('#review-total')).toHaveText(cartTotalValue);

        for(const {selector, expected} of reviewChecks){
            await expect(card25.locator(selector)).toHaveText(expected);
        }
    });

    await test.step('confirm order', async () => {
        await confirmBtn.click();
        await expect(checkoutstep3).toBeHidden();
        await expect(success).toContainText('Order confirmed!');
        await expect(orderID).toHaveText(/WDU/);
        await expect(startNewOrderBtn).toBeEnabled();
    });

})
test('testcase-25. Shop & Checkout Flow', async ({ page })=>{
    //Generate tests. Break them. Fix them. Refactor them. Review them. This is the whole course in one flow.

    const getCard = (cardTitle: string, page:Page) => page.locator('.card').filter({has: page.getByRole('heading', {name:cardTitle})});
    const card25 = getCard('25. Shop & Checkout Flow', page);
    const checkoutStep1 = card25.locator('#checkout-step-1');
    const checkoutStep2 = card25.locator('#checkout-step-2');
    const step1Dot1 = card25.locator('#checkout-step-dot-1');
    const step2Dot2 = card25.locator('#checkout-step-dot-2');
    const emptyCartError = checkoutStep1.locator('#cart-empty-error');
    const proceedBtn = checkoutStep1.getByRole('button', {name:'Proceed to Delivery'});
    const cartRows = card25.locator('#cart-items > div');
    const cartTotal = card25.locator('#cart-total');
    const products = card25.locator('.product-card-item');
    const cartItem = (name:string)=> cartRows.filter({hasText:name});

    // helper: returns the product box for a given name
    const product = (name:string)=>products.filter({hasText:name});

    // helper: set quantity, then click Add
    const addProduct = async(name:string, qty:number)=>{
        const item = product(name);
        await item.locator('input[type="number"]').fill(String(qty)); 
        await item.getByRole('button', {name:'Add'}).click();
    };

    await test.step('starts on step 1 with an empty cart', async()=>{
        await expect(step1Dot1).toHaveClass(/active/);
        await expect(step1Dot1).toBeVisible();
        await expect(step1Dot1).toHaveText('1 — Products');
        await expect(cartRows).toHaveCount(0);
    });

    await test.step('cannot proceed with an empty cart', async()=>{
        await expect(emptyCartError).toBeHidden();
        await proceedBtn.click();
        await expect(emptyCartError).toHaveText('Add at least one item to continue.');
        await expect(checkoutStep1).toBeVisible();
    });

    await test.step('add products', async()=>{
        await addProduct('Wireless Headphones', 2);
        await addProduct('Mechanical Keyboard TKL', 1);
        await expect(cartRows).toHaveCount(2);
        await expect(cartRows).toHaveText(['Wireless Headphones ×2£179.98', 'Mechanical Keyboard TKL ×1£129.99']);
        //Verifying each row
        await expect(cartItem('Wireless Headphones').locator('span').first()).toHaveText('Wireless Headphones ×2');
        await expect(cartItem('Wireless Headphones').locator('span').last()).toHaveText('£179.98');
        //Verify Total
        await expect(cartTotal).toHaveText('£309.97');
    });

    await test.step('proceed to step 2-Details', async()=>{
        await proceedBtn.click();
        await expect(checkoutStep2).toBeVisible();
        await expect(step2Dot2).toHaveClass(/active/);
        await expect(step2Dot2).toBeVisible();
        await expect(step2Dot2).toHaveText('2 — Details');
        await expect(emptyCartError).toBeHidden();
    });

    //#Step 2
    const field = (name:string)=>checkoutStep2.getByPlaceholder(name);
    const reviewOrderBtn = checkoutStep2.getByRole('button', {name:'Review Order'});
    await test.step('fill contact details', async()=>{
        //verify error msg for blank name
        await reviewOrderBtn.click();
        await expect(checkoutStep2.locator('#checkout-name-err')).toBeVisible();
        await expect(checkoutStep2.locator('#checkout-name-err')).toHaveText('Full name required (first and last)');
        await field('Jane Doe').fill('Jane Doe');
        await reviewOrderBtn.click();
        
        //verify error msg for blank email name
        await reviewOrderBtn.click();
        await expect(checkoutStep2.locator('#checkout-email-err')).toBeVisible();
        await expect(checkoutStep2.locator('#checkout-email-err')).toHaveText('Valid email required');
        await field('jane@example.com').fill('jane@example.com');
        await reviewOrderBtn.click();

        //verify error msg for blank address name
        await reviewOrderBtn.click();
        await expect(checkoutStep2.locator('#checkout-address-err')).toBeVisible();
        await expect(checkoutStep2.locator('#checkout-address-err')).toHaveText('Address is required');
        await field('123 High Street').fill('123 High Street');
        await reviewOrderBtn.click();

        //verify error msg for blank city name
        await reviewOrderBtn.click();
        await expect(checkoutStep2.locator('#checkout-city-err')).toBeVisible();
        await expect(checkoutStep2.locator('#checkout-city-err')).toHaveText('City is required');
        await field('e.g. London').fill('London');
        await reviewOrderBtn.click();

        //verify error msg for postcode 
        await reviewOrderBtn.click();
        await expect(checkoutStep2.locator('#checkout-postcode-err')).toBeVisible();
        await expect(checkoutStep2.locator('#checkout-postcode-err')).toHaveText('Valid UK postcode required (e.g. SW1A 1AA)');
        await field('e.g. SW1A 1AA').fill('SW1A 1AA');
        await reviewOrderBtn.click();
    })

    //#Step 3
    const confirmOrderBtn = card25.getByRole('button', {name:'Confirm Order'});
    const step3Dot3 = card25.locator('#checkout-step-dot-3');
    const checkoutSuccess = card25.locator('#checkout-success');
    const checkoutRestartBtn = card25.getByRole('button', {name:'Start New Order'});
    const orderIDElement = card25.locator('#checkout-order-id');

    await test.step('proceed to step 3-Review', async()=>{
        await expect(step3Dot3).toBeVisible();
        await expect(step3Dot3).toHaveClass(/active/);
        //NOTE; toHaveText reads hidden DOM text too
        //Add toBeVisible()
        await expect(step3Dot3).toBeVisible();
        await expect(step3Dot3).toHaveText('3 — Review');
    });

    await test.step('confirm order', async()=>{
        await confirmOrderBtn.click();
        await expect(checkoutSuccess).toContainText('Order confirmed!');
        await expect(checkoutSuccess).toContainText('Your order ID is');
        await expect(checkoutRestartBtn).toBeEnabled();
        //capture order ID
        // const orderID = await orderIDElement.innerText();
        // await expect(orderID).toContain(/WDU/);
        await expect(orderIDElement).toBeVisible();
        await expect(orderIDElement).toHaveText(/WDU/);
        });

});

