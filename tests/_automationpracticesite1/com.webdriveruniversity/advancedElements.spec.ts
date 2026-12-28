import { test, expect, Page} from '@playwright/test';
test.describe('Advanced testcases', () => {

test.beforeEach(async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
  });


 test.only('testcase20: localStorage session', async({ page, context })=>{
    //Assert localStorage directly — the UI can lie.

    /*{token: "abc123", user: "testuser", expires: 1791344399608}
    expires: 1791344399608
    token: "abc123"
    user: "testuser"*/

    const getCard = (page: Page, title: string)=> page.locator('.card').filter({has: page.getByRole('heading', {name: title})});
    const card20 = getCard(page, '20. localStorage Session');
    await card20.getByPlaceholder('testuser').fill('testuser');
    await card20.getByPlaceholder('pass123').fill('pass123');
    await card20.getByRole('button', {name: 'Login'}).click();
    await expect(card20.locator('#ls-welcome')).toHaveText('Welcome, testuser');

    //Two ways to store the cache
    //1. Using page.evaluate(()=>({...localStorage}))

    //everything, as an object
    const allLocalStorageObjects = await page.evaluate(()=>({...localStorage}));
    console.log(allLocalStorageObjects);

    //Fetching only one key
    const wduSession = await page.evaluate(()=>JSON.parse(localStorage.getItem('wdu-session') ?? 'null'));
    console.log(wduSession);

    //Use expect.poll() to aseert retry
    await expect.poll(()=>wduSession).toMatchObject({
                                                    token: "abc123", 
                                                    user: 'testuser'
                                                    });

    const setTokenValue2 = await page.evaluate(()=>wduSession.setItem("token2", "xyz321"));
    console.log(setTokenValue2);
    const deletetokenValue2 = await page.evaluate(()=>wduSession.removeItem("token2"));
    console.log(deletetokenValue2);
    const clearStorage = await page.evaluate(()=>wduSession.clear());
    console.log(wduSession);





    //2. Using context.storageState()
    //context.storageState() returns the cookies and localStorage of every origin:

    // const localStorageState = await context.storageState();
    // console.log(localStorageState);
    // console.log(localStorageState.origins[0].localStorage);
    // console.log(localStorageState.origins[0].origin);
    // await card20.getByRole('button', {name: 'Logout'}).click();
    // await context.clearCookies();
    // console.log(localStorageState);

    // const requestResponse = page.waitForResponse(response=>
    //     response.body() === &&
    //     response.status() === 200 &&
    //     response.allHeaders() 
    // )

    //invalid username/pwd
    await page.reload();
    await card20.getByRole('button', {name: 'Logout'}).click();
    await card20.getByRole('button', {name: 'Login'}).click();
    await expect(card20.locator('#ls-error')).toHaveText('Invalid credentials');

 });


test('testcase24: New tab and Popup confirm msg', async({ page, context, browser })=>{
    //Opens a new tab. Capture the popup and assert its content like any other page.
    const getCard = (page: Page, title: string)=> page.locator('.card').filter({has: page.getByRole('heading', {name: title})});
    const card24 = getCard(page, '24. New Tab / Popup');
    const openConfirmationBtn = card24.getByRole('button', {name: 'Open Confirmation'});

    const [newTab] = await Promise.all([
        page.waitForEvent('popup'),     //Use popup event to handle a new tab
        openConfirmationBtn.click(),
    ]);

    //If Promise.All([..]) is not used
    //const popupPromise = await page.waitForEvent('popup');    
    //page.waitForEvent('popup') fires only for tabs opened by this page
    //await openConfirmationBtn.click();
    //const newTab = await popupPromise;

    //New tab:
    await expect(card24.locator('#new-tab-status')).toContainText('New tab opened');
    await expect(newTab.locator('#popup-heading')).toHaveText('Order Confirmation');
    await expect(newTab.locator('#popup-order-ref')).toHaveText('WDU-POPUP-001');
    await expect(newTab.locator('#popup-note')).toHaveText('Assert this content from the new tab in your automated test.');
    await newTab.getByRole('button', {name:'Confirm'}).click();
    await expect(newTab.locator('#popup-confirmed')).toHaveText('Confirmed!');
    await newTab.close();
    await expect(card24.getByRole('button', { name: 'Open Confirmation' })).toBeVisible();

    // const newContext = await browser.newContext();      //both NOT needed, They create a separate, empty browser session 
    // const newPg = await newContext.newPage();            // that has nothing to do with the popup.
    // const [newTab] = await Promise.all(([
    //      context.waitForEvent('page'),
    //     openConfirmationBtn.click(),
    //     await expect(card24.locator('#new-tab-status')).toHaveText('New tab opened — switch to it and assert its content.'),
    // ]));
    // const pages = context.pages();           //Each tab/window is a separate Page object. 
                                                // Keep a variable for each (page, newTab, newWindow) 
                                                // and act on whichever you need. There's no "switch" like in Selenium.
    // pages[0].bringToFront();                 //is only for watching in headed mode.

    // await context.close();
    // await newPg.close();
    // await newTab.close();
})

test('testcase16: assert the hidden success message', async({ page })=>{
    //Submit works. The result is written to the DOM — just not where you can see it. 
    //Inspect the DOM after submitting, then write a test that finds it.
  
    const getCard = (page: Page)=>page.locator('.card').filter({has: page.getByRole('heading', {name:'16. Invisible Success'})});
    const card16 = getCard(page);
    const errorMsg = card16.locator('#ghost-email-err');
    const emailID = 'abc@abc.com';
    const successResult = card16.locator('#ghost-result');

    //verify the invalid error msg
    await card16.getByPlaceholder('you@example.com').fill('com');
    await card16.getByRole('button', {name:'Submit'}).click();
    await expect(errorMsg).toBeVisible();
    await expect(errorMsg).toHaveText('Valid email required');

    //successful submit
    //await page.reload();
    await card16.getByPlaceholder('you@example.com').fill(emailID);
    await card16.getByRole('button', {name:'Submit'}).click();
    await expect(successResult).toHaveText('Form submitted successfully. Confirmation sent to abc@abc.com.');
})

test('testcase17: Capture dynamic time', async({ page })=>{
    //Assert the right thing at the right time.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card17 = page.locator('.card').filter({has: page.getByRole('heading', {name:'17. Timing Mismatch'})});
    const counter = card17.locator('#timing-counter');
    const captured = card17.locator('#timing-captured');
    const result = card17.locator('#timing-verify-result');
    await card17.getByRole('button', {name: 'Capture'}).click({delay:2000});
    const expectedTime = await captured.innerText();
    await expect(captured).toHaveText(expectedTime);
    console.log(await captured.innerText());
    console.log(expectedTime);

    //Claude code: working
    // const card17 = page.locator('.card').filter({
    //     has: page.getByRole('heading', { name: '17. Timing Mismatch' }),
    // });
    // const counter = card17.locator('#timing-counter');
    // const captured = card17.locator('#timing-captured');
    // const result = card17.locator('#timing-verify-result');

    // // 1. Capture, then wait for the frozen value to appear (no fixed sleeps)
    // await card17.getByRole('button', { name: 'Capture' }).click({delay: 2000});
    // await expect(captured).not.toHaveText('—');
    // await expect(captured).toHaveText(/^\d+$/);

    // // 2. The captured value stays put while the counter keeps moving
    // const frozen = await captured.innerText();
    // await expect(counter).not.toHaveText(frozen);   // counter has moved on
    // await expect(captured).toHaveText(frozen);      // captured has not
    // console.log(await captured.innerText());
    // console.log(frozen);

    // // 3. Verify, then assert the result
    // await card17.getByRole('button', { name: 'Verify' }).click();
    // await expect(result).not.toBeEmpty();
    // console.log(await result.innerText()); 

});

test('testcase15: Stale element', async({ page })=>{
    //Items silently rebuild every 2.5s. Click an old reference and you'll be clicking a ghost.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card15= page.locator('.card').filter({has: page.getByRole('heading', {name:'15. Stale Element'})});
    

    //await card15.locator('#stale-list').filter({hasText: 'Review PR #42'}).click();    //Incorrect use of filter()   
    //Wrong: it still point and click on the div having the mentioned the id and not on the list item
    //SEE BELOW:

    //NOTE: Observe different ways of locating the element:

    //2. locating by locator({hasText})
    await card15.locator('#stale-list li', {hasText: 'Fix build error'}).click();
    await expect(card15.locator('#stale-log')).toContainText('Clicked: Fix build error');
    
    //Scope only as far as needed to make the locator unique. The card contains one list, so omit locator('#stale-list'):
    //Extra levels like #stale-list add nothing here, and they break if someone renames the id. 
    // Add one only when a card has several lists and you need to say which.
    //1. locating by locator().getByText()
    //await card15.locator('#stale-list').getByText('Review PR #42').click();
    await card15.getByText('Review PR #42').click();
    await expect(card15.locator('#stale-log')).toContainText('Clicked: Review PR #42');



    //3. locating by .getByRole().filter();
    //await card15.locator('#stale-list').getByRole('listitem', {name: 'Update changelog'}).click();    //incorrect 
    //Wrong: listitem name is not the itemName
    await card15.locator('#stale-list').getByRole('listitem').filter({hasText:'Update changelog'}).click();
    await expect(card15.locator('#stale-log')).toContainText('Clicked: Update changelog');

    //4. optimised way
    //const item = (itemName: string)=>card15.getByRole('listitem', {name: itemName});  //incorrect
    const item = (itemName: string)=>card15.getByRole('listitem').filter({hasText:itemName});
    await item('Deploy to staging').click();
    await expect(card15.locator('#stale-log')).toContainText('Clicked: Deploy to staging');
    await item('Write test report').click();
    await expect(card15.locator('#stale-log')).toContainText('Clicked: Write test report');

    //Not reqd in Playwright
    //await card15.getByRole('button', {name:'Force Re-render'}).click();
    
});

test('testcase14: drag and drop tasks on the scrum board', async({ page })=>{
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card14= page.locator('.card').filter({has: page.getByRole('heading', {name:'14. Priority Board'})});
    const column = (title: string)=> card14.locator('.board-column').filter({has: page.locator('.board-col-title', {hasText:title})});
    const task = (name: string)=> card14.locator('.task-card', {hasText: name});
    const boardResults = card14.locator('#board-result');
 
    const backlog = column('Backlog');
    const inProgress = column('In Progress');

    //before dragging verify the items
    await expect(backlog.locator('.task-card')).toHaveText(['Fix login bug', 'Write unit tests', 'Update docs']);
    await expect(backlog.locator('.task-card')).toHaveCount(3);

    //drag items
    await task('Fix login bug').dragTo(inProgress);
    await expect(boardResults).toContainText(`"Fix login bug" moved to In Progress`);

    //after drag verification of the items
    await expect(backlog.locator('.task-card')).toHaveCount(2);
    await expect(inProgress.locator('.task-card')).toHaveText('Fix login bug');
    await expect(inProgress.locator('.task-card')).toHaveCount(1);
})

test('testcase14.1: drag and drop tasks on the scrum board', async({ page})=>{
    //Optimized version of this testcase is above
    //Drag tasks between columns. Assert final board state.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card14 = page.locator('.card').filter({has: page.getByRole('heading', {name: '14. Priority Board'})});
    const columnName = card14.locator('.board-column');
    // console.log(await dropArea.isVisible());
    const inProgressColumn = columnName.filter({has: page.locator('.board-col-title', { hasText: 'In Progress' })});
    //const inProgressColumn = columnName.filter({has:page.getByText('In Progress')});
    //const inProgressColumn = columnName.getByText('In Progress');
    console.log(await inProgressColumn.isVisible());
    //const backlogColumn = dropArea.getByText('Backlog');
    //console.log(await backlogColumn.isVisible());
    const dragItems = card14.locator('.task-card');
    console.log(await dragItems.allInnerTexts());
    console.log(await dragItems.getByText('Write unit tests').isVisible());
    await dragItems.getByText('Write unit tests').dragTo(inProgressColumn);
    console.log(await dragItems.allInnerTexts());
    console.log(await inProgressColumn.innerText());
    console.log(await page.locator('#inprogress-column').locator('.task-card').allInnerTexts());
    await expect(card14.locator('#inprogress-column').locator('.task-card')).toHaveCount(1);
    console.log(await card14.locator('.board-column').filter({has: page.getByText('In Progress')}).locator('.task-card').allInnerTexts());
    const boardResults = card14.locator('#board-result');
    await expect(boardResults).toContainText(`"Write unit tests" moved to In Progress`);

});


test('testcase13: File uploader', async({ page})=>{
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');

    //const card13 = page.locator('.card').getByRole('heading', {name:'13. File Upload Validator'});
    //above locator is wrong because it is pointing directly to the heading element, not the card. 
    // Also, ('.body') is not directly under the heading element, so it will not be found. 
    // It is sibling to the heading element, not a child.

    //scope it to the card element, so that other sibling elements could be located within the card.
    //Use filter() to scope the locator to the card element that contains the heading 
    // with the text '13. File Upload Validator'.
    const card13 = page.locator('.card').filter({has:page.getByRole('heading', {name:'13. File Upload Validator'})});

    //verify the error msg for no file selected
    await card13.getByRole('button', {name:'Validate & Upload'}).click();
    await expect(card13.locator('#file-error')).toHaveText('No file selected.');

    //Upload a file and verify the success msg
    await card13.getByRole('button', {name:'Choose file'}).setInputFiles('./test-data-download/test.pdf');
    await card13.getByRole('button', {name:'Validate & Upload'}).click();
    await expect(card13.locator('#file-result')).toContainText('File acceptedName: test.pdf');

    //Check max file size error msg
    await page.reload();
    await card13.getByRole('button', {name:'Choose file'}).setInputFiles('./test-data-download/IMG_0448.jpeg');
    await card13.getByRole('button', {name:'Validate & Upload'}).click();
    await expect(card13.locator('#file-error')).toContainText('File too large');

});



test('testcase12: Filter Employee table by ColumnName', async({ page})=>{
    //Filter by department, sort by salary, assert exact values.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card12 = page.locator('.card').filter({has: page.getByRole('heading', {name:'12. Employee Directory'})});
    const empTable= card12.locator('#employee-table');
    const empTableRows = empTable.locator('#employee-tbody');
    //Filter by department
    //Always use role based selectors for buttons, links, checkboxes, radio buttons, and other interactive elements.
    //here we can use getByRole('textbox') to locate the input field for filtering by department instead of ID
    //await card12.locator('.body #table-filter').fill('HR');
    await card12.locator('.body').getByRole('textbox').fill('HR');

    const rows = empTableRows.getByRole('row');
    //To see the default order, before sorting.
    console.log(await rows.allInnerTexts());        //returns an array of all the rows' text content

    await expect(rows).toHaveCount(2);
    await expect(rows).toContainText(['Lucy', 'Chris']);
    console.log(await rows.locator('td:first-child').allInnerTexts());

    //role based selectors
    //array order should be maintained as per the table order
    //search by pseudo-class selector
    await expect(rows.locator('td:first-child')).toContainText(['Lucy Chen', 'Chris Nakamura']);
    //seatch by filtering by text content
    await expect(rows.filter({hasText: 'Chris Nakamura'})).toBeVisible();
    //search by role and name
    await expect(rows.getByRole('cell', {name: 'Lucy Chen'})).toBeVisible();

    //WIP: to be impemented:
    //await expect(rows.getByRole('cell', {name: 'Chris Nakamura'}).locator('..')).toHaveClass(/employee-row/);
    //await expect(rows.getByRole('cell', {name: 'Chris Nakamura'})).toHaveAttribute('data-row-id', '3');

    //Avoid nth based selectors as they are brittle and can break easily. Instead, use role-based selectors or text-based selectors to locate elements in a more reliable way.
    //await expect(empTableRows.locator('tr').nth(-1).locator('td').nth(0)).toHaveText('Chris Nakamura');
});

test('testcase12.1: Sort Employee table by ColumnName', async({ page})=>{
    //Better apporach would be in the next testcase
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card12 = page.locator('.card').filter({has: page.getByRole('heading', {name:'12. Employee Directory'})});
    const empTable= card12.locator('#employee-table');
    const empTableBody = empTable.locator('#employee-tbody');
    const rows = empTableBody.getByRole('row');
    //const headers = empTable.locator('thead tr').getByRole('columnheader');
    const headers = empTable.locator('thead tr').locator('th');
    console.log('Before sorting:');
    console.log(await headers.allInnerTexts());
    //Sort by salary
    //Lowest to Highest
    await headers.filter({hasText:('Salary')}).click();
    //verify the order of the rows after sorting
    await expect(rows).toHaveCount(15);
    //first row should have the lowest salary
    await expect(rows.first().locator('td:first-child')).toHaveText('Fiona Walsh');
    //Highest to Lowest
    await headers.filter({hasText:('Salary')}).click();
    await expect(rows.first().locator('td:first-child')).toHaveText('Daniel Wright');
});

//WIP
test('testcase12.2: Sort Employee table by Column Index', async({ page})=>{
    //Sort table by Salary column
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card12 = page.locator('.card').filter({has: page.getByRole('heading', {name:'12. Employee Directory'})});
    const empTable= card12.locator('#employee-table');
    const empTableBody = empTable.locator('#employee-tbody');
    const rows = empTableBody.getByRole('row');
    const coulmnHeaders = empTable.locator('thead th');
    const salaryHeader = coulmnHeaders.filter({hasText:('Salary')});

    //Step-1: Find the index of the Salary column
    const columnNames = await coulmnHeaders.allInnerTexts();
    const salaryColumnIndex = columnNames.findIndex(name => name.trim() === 'Salary');
    console.log('Salary column index:', salaryColumnIndex);

    //Step-2: read the salary values from the table and store them in an array
    const salaryValues = await rows.evaluateAll((rows, salaryColumnIndex) => {
        return rows.map(row => {
            const cells = row.querySelectorAll('td');
            return parseFloat(cells[salaryColumnIndex].textContent.replace(/[^0-9.-]+/g,""));
        });
    }, salaryColumnIndex);
    console.log('Salary values before sorting:', salaryValues);

    async function getSalaryValues() {
        const salaryValues = await rows.locator('td:nth-child(' + (salaryColumnIndex + 1) + ')').allTextContents();
        return salaryValues.map(value => Number(value.replace(/[^0-9,]/g, '')));
     };

     //Step-3: read the data once and build the expected sorted array
        const expectedSortedSalariesAsc = [...salaryValues].sort((a, b) => a -b);
        const expectedSortedSalariesDesc = [...salaryValues].sort((a, b) => b - a);
        const originalSalariesValues = await getSalaryValues();
        const expectedLowtoHighSalaries = [...originalSalariesValues].sort((a, b) => a - b);
        const expectedHightoLowSalaries = [...originalSalariesValues].sort((a, b) => b - a);

    //Step-4: Click on the Salary header to sort the table and verify the order
       await salaryHeader.click();
       const actualSortedSalariesAsc = await getSalaryValues();
       console.log('Salary values after sorting asc', actualSortedSalariesAsc);
       //await expect.poll(getSalaryValues).toEqual(expectedSortedSalariesAsc);
       await expect(actualSortedSalariesAsc).toEqual(expectedSortedSalariesAsc);

     //Step-5: Click on the Salary header again to sort the table in descending order and verify the order
       await salaryHeader.click();
       const actualSortedSalariesDesc = await getSalaryValues();
       console.log('Salary values after sorting desc', actualSortedSalariesDesc);
       await expect(actualSortedSalariesDesc).toEqual(expectedSortedSalariesDesc);


});

test('testcase11: Shadow DOM Widget', async({ page })=>{
    //The form's internals are hidden inside a web component. Most test tools can reach inside — some can't.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card11 = page.locator('.card').filter({has:page.getByRole('heading', {name: '11. Shadow DOM Widget'})});
    const shadowResult = card11.locator('#shadow-result');
    await card11.getByPlaceholder('Enter any value').fill('Username');
    await card11.getByRole('button', {name: 'Submit'}).click();
    await expect(shadowResult).toHaveText('Echo: Username');
});


test('testcase-10: iframe login', async({ page })=>{
    //The login form lives inside an iframe. All interactions must be scoped to that frame.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const card10 = page.locator('.card').filter({has:page.getByRole('heading', {name:'10. iFrame Login'})});
    const loginFrame = card10.frameLocator('#login-frame');

    await loginFrame.getByPlaceholder('admin').fill('admin');
    await loginFrame.getByPlaceholder('secret123').fill('secret123');
    await loginFrame.getByRole('button', {name: 'Login'}).click();
    await expect(loginFrame.locator('#frame-result').getByText('Login successful')).toBeVisible();
    await expect(loginFrame.locator('#frame-result')).toHaveText('Login successful');
    //Best practice: Always use the .toHaveText() assertion to verify the text content of an element, 
    // rather than using .textContent(), .toBeVisible() directly.

    //invalid login
    await page.reload();
    await loginFrame.getByPlaceholder('admin').fill('admin1');
    await loginFrame.getByPlaceholder('secret123').fill('password1');
    await loginFrame.getByRole('button', {name: 'Login'}).click();
    const expectedErrorMsg = await loginFrame.locator('#frame-result').textContent();
    await expect(expectedErrorMsg).toContain('Invalid credentials');
    //NOTE: If you miss the 'await' in expectedErrorMsg, the test will fail with the following error:
    //Received object: {Symbol(async_id_symbol): 13918, Symbol(trigger_async_id_symbol): 12036, Symbol(kResourceStore): undefined}
});

test('testcase-9: lazy-rendered element', async({ page })=>{
    //The element isn't on the page yet. 
    // It only appears after something happens. 
    // Write a test that waits for it properly.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const lazyEle = page.locator('#lazy-element');
    await expect(lazyEle).toBeHidden();
    await page.getByRole('button', {name: 'Reveal Element'}).click();
    await expect(lazyEle).toBeVisible();
    await expect(lazyEle).toContainText('I just appeared! Selector: ');
});

test('toggle button and test the revealed text', async({ page })=>{
    await page.goto('https://ultimateqa.com/complicated-page');
    // await page.locator('#A_toggle').click();
    // const msg = page.locator('.et_pb_toggle_content');
    // await expect(msg).toContainText('Inside of toggle');

    //Incorrect assertion as The text "Inside of toggle" is already in the DOM 
    //it's just hidden via display: none. 
    // textContent doesn't care about CSS at all; 
    // it reads the raw text node regardless of whether the browser is rendering it on screen. 
    // So assertion is technically true both before and after the click, 
    // which is exactly why commenting out .click() doesn't break the test

    //Correct assertion for visibility:hidden, display:none or opactity:0
    const toggleContent = page.locator('.et_pb_toggle_content');
    await expect(toggleContent).toBeHidden();
    await page.locator('#A_toggle').click(); 
    await expect(toggleContent).toBeVisible();
    await expect(toggleContent).toContainText('Inside of toggle');
});

test('testcase6: click on moving target', async({ page })=>{
    //The button keeps moving around the screen. 
    // Write a test that catches it — without just getting lucky.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    await page.getByRole('button', {name: 'Catch Me'}).click();
    await expect(page.locator('#toast')).toHaveText('Got it!');
})

test('testcase-8: race condition test', async({ page })=>{
    //Two operations run at the same time and only one wins. 
    // Write a test that always asserts the right outcome — no matter who finishes first.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    await Promise.all([
        page.getByRole('button', {name: 'Start Race A'}).click(),
        page.getByRole('button', {name: 'Start Race B'}).click(),
    ]);
    await expect(page.locator('#race-result')).toHaveText(/Race A won | Race B won/i);
});

test('testcase-2: Flaky loader', async({ page})=>{
    //Click the button and content appears — eventually. Sometimes fast, sometimes slow. 
    // Write a test that waits for it reliably every time.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const flakyContent = page.locator('#flaky-content');
    const flakyLoader = page.locator('#flaky-loading');
    await expect(flakyContent).toBeHidden();
    await page.getByRole('button', {name:'Load Content'}).click();
    await expect(flakyContent).toBeVisible();
    await expect(flakyLoader).toContainText('Loading...');
    await expect(flakyContent).toContainText('Content loaded successfully!');
    flakyContent.filter({hasText:'Content loaded successfully!'});
    await expect(page.getByRole('button', {name:'Click Me Now'})).toBeVisible();
});

test('Dynamic selectors', async({ page })=>{
    //The login form looks simple — but the element classes change every time the page loads. 
    //write a test that still finds the right elements.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    const dynamicLoginCard = page.locator('[data-testid="dynamic-login-card"]');
    for(let i=0; i<2; i++){
    await page.getByPlaceholder('Username').fill('Username');
    await page.getByPlaceholder('Password').fill('Password');
    await dynamicLoginCard.locator('.body').filter({has:page.getByRole('button', {name:'Login'})}).click();
    await expect(page.locator('#dynamic-success')).toHaveText('Login successful');
    await page.reload();
    console.log('reloaded page', i + 'times');
    };
    //Invalid test:
    await dynamicLoginCard.locator('.body').filter({has:page.getByRole('button', {name:'Login'})}).click();
    await expect(page.locator('#dynamic-error')).toHaveText('Invalid credentials');

});

test('testcase3: Multi-step form', async({ page })=>{
    //A three-step form with validation at every stage. 
    // Write tests that complete the full journey and catch every error along the way.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    
    //#Step-1
    //click Next and verify the fullName and lastName error msg
    const formBody= page.locator('#multi-step-form');
    await formBody.locator('#ms-next-1').click();
    await expect(formBody.getByText('Full name required (first and last)')).toBeVisible();
    //await page.pause();
    await expect(formBody.getByText('Valid email required')).toBeVisible();
    
    //Fill the detail and verify error msg not visible
    await formBody.getByRole('textbox', {name: 'Jane Doe'}).fill('Jane Doe');
    await formBody.locator('#ms-email').fill('abc@abc.com');

    //Check back btn is hidden untill all mand data is filled and clicked on the Next btn
    await expect(formBody.locator('#ms-back-2')).toBeHidden();
    await formBody.locator('#ms-next-1').click();
    await expect(formBody.locator('#step-text')).toHaveText('Step 2 of 3');

    //Go back and verify the step number
    await expect(formBody.locator('#ms-back-2')).toBeVisible()
    await formBody.locator('#ms-back-2').click();
    await expect(formBody.locator('#step-text')).toHaveText('Step 1 of 3');
    //click Next to go to the next step again
    await formBody.locator('#ms-next-1').click();

    //#Step-2
    await expect(formBody.getByText('Country is required')).toBeHidden();
    const countryList= page.locator('#ms-country');
    //Two ways to select the drop-down value:
    //1. single selection matching value or label 
    //await countryList.selectOption('United States');    
    //2. single selection matching the displayed label
    await countryList.selectOption({label: 'United States'});
    //3. multi-selection --> .selectOption(["value1", "value2"]);

    //Assert using value attribute
    await expect(countryList).toHaveValue('US');
    await formBody.locator('#ms-next-2').click();

    //#Step-3
    await formBody.getByRole('textbox', {name: 'Option'}).fill('Comments');
    //Verify error msg for accept terms
    await formBody.getByRole('button', {name:'Submit'}).click();
    await expect(formBody.locator('#ms-terms-err').getByText('You must accept the terms')).toBeVisible();

    //Accept the terms
    const acceptTermsCheckBox = formBody.getByRole('checkbox', {name:'I accept'});
    //Note: test did not fail because Playwright's getByRole performs a partial, case-insensitive match by default 
    // when using a string for the name option.
    //to forcefully match the exact displayed label use exact:true OR reg-exp as /^I accept...conditions$/  

    await acceptTermsCheckBox.check();
    expect(acceptTermsCheckBox.isChecked).toBeTruthy();
    await expect(formBody.locator('#step-text')).toHaveText('Step 3 of 3');
    await formBody.getByRole('button', {name:'Submit'}).click();
    const submitMsg = page.locator('#step-done');
    await expect(submitMsg).toHaveText('Form submitted successfully.');
});

test('testcase4: Auto-dismiss toast', async({ page })=>{
    //A notification pops up and disappears in seconds. 
    // Your test needs to catch it while it's there — then confirm it's gone.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    await page.getByRole('button', {name:'Trigger Toast'}).click();
    await expect(page.locator('#toast')).toHaveClass(/toast show/i);
    await expect(page.locator('#toast').getByText('Action completed')).toBeVisible();
});

test('testcase5: re-enabled button after delay', async ({ page})=>{
    //Click the button and it disables itself. Then it comes back. 
    // Write a test that handles both states without guessing on timing.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');
    //first click
    await page.getByRole('button', {name:'Click Me'}).click();
    //second click after dynamic wait
     await page.getByRole('button', {name:'Click Me'}).click();
});


test('testcase7: conditional validation', async ({ page})=>{
    //Fill in your email and an extra field might appear — or it might not. 
    // Write tests that handle both scenarios correctly.
    await page.goto('https://webdriveruniversity.com/AI-Playground/index.html');

    //Always scope the card to avoid any other card with same button name
    const card7 = page.locator('.card').filter({has:page.getByRole('heading', {name:'Conditional Validation'})});
    await card7.getByRole('button', {name:'Submit'}).click();

    //verify email error
    //const verificationCode = page.locator('#cond-code');
    await card7.getByRole('button', {name:'Submit'}).click();
    const emailMsgError = page.locator('#cond-email-err').getByText('Valid email required');
    await expect(emailMsgError).toBeVisible();


    //Fill the email and verification code
    //Enter email
    await page.locator('#cond-email').fill('test@example.com');
    await card7.getByRole('button', {name:'Submit'}).click();
    await expect(page.locator('#cond-result').getByText('Verification required. Please enter the code.')).toBeVisible();
   
    //verify Verification code error 
    await card7.getByRole('button', {name:'Submit'}).click();
    const codeMsgError = page.locator('#cond-code-err').getByText('Valid 6-digit code required');
    await expect(codeMsgError).toBeVisible();
    //Fill the verification code and submit
    await page.getByPlaceholder('6-digit code').fill('123456');
    await page.getByPlaceholder('6-digit code').fill('123456');
    await card7.getByRole('button', {name:'Submit'}).click()
    await expect(page.locator('#cond-result').getByText('Submitted successfully.')).toBeVisible();
});

});