import{test, expect} from '@playwright/test';
import  loginPg  from './loginFreeCRM';

let loginPgObj : loginPg;
test.beforeEach( async ({page})=>{
     loginPgObj = new loginPg(page);
    console.log(test.info().title);
})

test('Verify URL navigation', async({page})=>{
    const loginPgObj = new loginPg(page);
    await loginPgObj.navigateURL();
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?action=Login&module=Users');
})

test('Verify a valid login', async ({page})=>{
    //const loginPgObj = new loginPg(page);--->Declaring in the before each hook
    //await loginPgObj.login('will', 'will');
    const title = await loginPgObj.login('will', 'will');
    console.log(title);
    expect(title).toBe('Welcome to the SuiteCRM 7 Demo');
    expect(loginPgObj.titleEle).toContainText('Welcome to the SuiteCRM 7 Demo');
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?module=Home&action=Demo');
})

test.only('Verify Log off', async ({page})=>{
    //const loginPgObj = new loginPg(page);
    await loginPgObj.login('will', 'will');
    await loginPgObj.logOff();
    expect(page).toHaveURL('https://demo.suiteondemand.com/index.php?module=Users&action=Login');
})