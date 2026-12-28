import{test, Page, expect} from '@playwright/test';
//import { loginPg } from './ProdcutListingPage';
import  ProdcutListingPage from './ProdcutListingPage';

//POM structure-->Storing elements as Strings
//Use BDD structure to initilize page only One time.


//let page : Page;
//Initializing page object would not work in test.before each hook
test.beforeEach( async ({})=>{
    console.log(test.info().title);
    //const loginPgObj = new loginPg(page);
})
test('Verify URL navigation', async({page})=>{

    const obj = new ProdcutListingPage(page);
    (await obj.addtoCartItem('Mouse')).click();

    const loginPgObj = new loginPg(page);
    await loginPgObj.navigateURL();
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?action=Login&module=Users');
})

test('Verify a valid login', async ({page})=>{
    const loginPgObj = new loginPg(page);
    //await loginPgObj.login('will', 'will');
    const title = await loginPgObj.login('will', 'will');
    console.log(title);
    expect(title).toBe('Welcome to the SuiteCRM 7 Demo');
    //expect(loginPgObj.titleEle).toContainText('Welcome to the SuiteCRM 7 Demo');
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?module=Home&action=Demo');
})

test.only('Verify Log off', async ({page})=>{
    const loginPgObj = new loginPg(page);
    await loginPgObj.login('will', 'will');
    await loginPgObj.logOff();
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?module=Users&action=Login');
})