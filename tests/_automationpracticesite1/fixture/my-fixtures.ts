import {test as base} from '@playwright/test';      //alising test class as base in the spec files
import { LoginPage } from '../POM-Structure-4/pages/loginPage';
import { DashboardPage } from '../POM-Structure-4/pages/dashboardPage';


//1. Test data / state setup using fixture
//Generate or seed data a test needs, without cluttering the test body:
type TestDataFixture = 
{
    randomUser: 
    {
        email: string,
        password: string
    }
}

export const test2 = base.extend<TestDataFixture>
({
    randomUser: async({}, use)=> {
        const user = { email: `user${Date.now()}@test.com`, password: 'password321'}
        await use(user);
    }
})

//2. create page objects using fixture
type Myfixture = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
} 

//Exporting two classes-->'test1' and 'export'
//You can only export test1 one time
export const test1 = base.extend<Myfixture>({

    //Creating login pg object from the LoginPage class
    //Instead of this==> const loginPage = new LoginPage(page);
    loginPage: async ({ page }, use) =>
    {
        await use(new LoginPage(page));
    },

    dashboardPage: async ({ page }, use) =>
    {
        await use(new DashboardPage(page));
    }, 

});

export { expect } from '@playwright/test';      //finally, exporting 'expect' assertions