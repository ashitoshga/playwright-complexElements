import { test, expect} from '../fixture-tests/fixture';
// import { LoginPage } from '../POM-Structure-4/pages/loginPage';
// import { DashboardPage } from '../POM-Structure-4/pages/dashboardPage';

//Saving auth.json file into the current working folder
import path from 'path';

//Using pageObj fixtures
test('Testcase-1 | user can login', async({ loginPage, dashboardPage})=>{
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(dashboardPage.settingsLink).toBeVisible();
})

//Using randomUser fixture to register user
test('Testcase-2 | a new user can register', async({ randomUser, loginPage})=>{
    await loginPage.goto();
    await loginPage.registerUser(randomUser.firstName,randomUser.lastName, randomUser.address, randomUser.mobile, randomUser.email, randomUser.password);
    await expect(loginPage.homePageTitle).toContainText('Products');
})

//Using auth state fixture
test.only('Testcase-3 | Skip the login and use auth.json file', async({ loggedInPage, dashboardPage})=>{
    await loggedInPage.goto('/dashboard');      //loggedInPage is a {page} object
    await expect(dashboardPage.welcomeMsg).toBeVisible();
})

//test.use({ storageState: path.join(__dirname, 'auth_testcase3.json') });
// test.describe.configure({ mode: 'serial' });
// const authPath = path.join(__dirname, 'auth_testcase3.json');
// test('Testcase-3.1 | Without using loggedInPage fixture to skip login', async({ page, loginPage})=>{
//     await page.goto('/');
//     await loginPage.login('standard_user', 'secret_sauce');
//     await page.waitForURL('**/inventory.html');
//     //await page.context().storageState({path: path.join(__dirname, 'auth_testcase3.json')});
//     await page.context().storageState( { path: authPath});
//     //console.log(path);
//     //path.join(joins the path and filename)
//     //__dirname retruns the current working directory
//     //console.log(path.join(__dirname, 'auth_testcase3.json'));
//     ///Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/tests/_automationpracticesite1/fixture-tests/auth_testcase3.json
// })

// const authPathFile = path.join(__dirname, 'auth.json')
// console.log(path.dirname);
// test.use({ storageState: authPathFile })
///Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/auth_testcase3.json
///Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/tests/_automationpracticesite1/fixture-tests/auth_testcase3.json

test('Testcase-3.2 | Skip the login and use auth_testcase3.json file', async({ page, dashboardPage})=>{
    await page.goto('/');      //loggedInPage is a {page} object
    await page.waitForURL('**/inventory.html')
    await expect(dashboardPage.welcomeMsg).toBeVisible();
})

//4. API client - Seed or verify data without touching the UI
test('Testcase- 4 | order appears via UI', async({ api })=>{
    const response = await api.get('/orders/123');      
    expect(response.ok).toBeTruthy();
})

//5. Fixture that seeds and cleans up 
test('Testcase-5 | order shows in the UI', async({ page, createdOrder})=>{
    await page.goto(`/orders/${createdOrder.id}`);
    await expect(page.getByText('Widget')).toBeVisible();
      // createdOrder.id gets deleted via the API automatically after this test, pass or fail
});

//6. Workrer scoped fixture - same connection reused across every test in this worker
test('TestCase-6 | reads from db connection', async({ dbConnection })=>{
    const result = await dbConnection.query('Select 1');
    expect(result.rows).toBeDefined();
});

//7. Auto-fixture - nothing to request; it just runs
test('Testcase-7 | plain test, no explicit fixture needed', async ({ page})=>{
    await page.goto('/');   // console logs from forEachTest print before/after this automatically
})

//8. Overridden 'context' - every test using 'page' here already has the 1920x1080 viewport,
// with zero fixture requested — it's baked into `context` itself
test('Testcase-8 | runs at full HD without configuring it per test', async ({ page })=>{
    const size = page.viewportSize();
    expect(size?.width).toBe(1920);
})

//9. Option fixture - read like any other value, but overridable per-project in playwright.config.ts
test('Testcase-9 | uses the configured environment', async({ page, environmentURL })=>{
    await page.goto('/');               //navigating to the baseURL
    await page.goto(environmentURL);    //Overriding baseURL using fixture
})