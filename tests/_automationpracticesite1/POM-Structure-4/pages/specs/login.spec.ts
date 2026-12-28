import {test, expect} from '@playwright/test';  //Not reqd but using this to show without fixture
import { LoginPage } from '../loginPage';
import { DashboardPage } from '../dashboardPage';

//importing custom fixtures to create page class objects
//import { test1, expect } from '../../../fixture/my-fixtures' 
// --> commenting 'export' as it is already imported in the first import step
import { test1, test2 } from '../../../fixture/my-fixtures'     //Note both test1 and test2 fixtures are imported




test1.describe('Login Functionality', ()=> {

    //Using fixture to create page class objects
    test1('user login with valid credentials', async ({ loginPage })=> 
    {
        await loginPage.goto();
        // await loginPage.login('user@example.com', '123456');
        // await expect(dashboardPage.welcomeMsg).toBeVisible();

        await loginPage.login('standard_user', 'secret_sauce');
        //await expect(dashboardPage).toHaveURL(/inventory\.html/);
    });

    //Using fixture to use random test data
    test2('user login with valid credentials', async ({  page, randomUser })=> 
    {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(randomUser.email, randomUser.password);
    });

    //Without fixtures-->Need to create pg objects every time
    test1('user sees error with invalid credentials', async({ page })=>
    {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user_invalid', 'secret_sauce_invalid');
        await expect(loginPage.errorMsg).toContainText('Username and password do not match any user in this service');
        await expect(dashboardPage.welcomeMsg).not.toBeVisible();
    })
    test1.fixme('user navigate to forgot password', async({ page })=>
    {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.forgotPwdLink.click();
        await expect(page).toHaveURL('/.*forgot-password/');
    })
})