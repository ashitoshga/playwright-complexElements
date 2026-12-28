//Different usage of fixtures 
//Generating random test data
//Saving auth
//Setting one time db connection
//Restricting worker scope
//

import { test as base, Page, APIRequestContext, Browser } from '@playwright/test';
import { LoginPage } from '../POM-Structure-4/pages/loginPage';
import { DashboardPage } from '../POM-Structure-4/pages/dashboardPage';
import fs from 'fs';
import path from 'path';
//import { authPathFile } from '../auth/auth.setup';

type TestFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    randomUser: {address:string, mobile:string, email:string, password: string, firstName: string, lastName: string};
    loggedInPage: Page;
    api: APIRequestContext;
    createdOrder: {id: string};
    forEachTest: void;
}

type WorkerFixture = {
    dbConnection: { query: (sql: string) => Promise <any> };
}

type Options ={
    environmentURL: string;
}

export const test = base.extend < TestFixtures & Options, WorkerFixture > ({
    //1. page objects
    loginPage: async ({ page }, use)=>{
        await use(new LoginPage(page));
    },
    dashboardPage: async ({ page }, use)=>{
        await use(new DashboardPage(page));
    },

    //2. test data
    randomUser: async ({}, use)=>{
        const user = {firstName: `first${Date.now()}`, lastName: `last${Date.now()}`, address:'Test address', mobile:'123456', password: 'password123',  email: `user${Date.now()}@test.com`, }
        await use(user);
    },

    //3. Reused auth state
    loggedInPage: async ({ browser }, use) => {
        // const authPathFile = path.join(__dirname, 'auth.json');;
        // if (!fs.existsSync(authPathFile)) {
        //     console.log('🔄 auth.json not found. Performing fresh login steps...');
        //     const setupContext = await browser.newContext();
        //     const setupPage = await setupContext.newPage();
            
        //     // Perform your standard login page orchestration
        //     await setupPage.goto('https://saucedemo.com');
        //     await setupPage.getByPlaceholder('Username').fill('standard_user');
        //     await setupPage.getByPlaceholder('Password').fill('secret_sauce');
        //     await setupPage.getByRole('button', { name: 'Login' }).click();
        //     await setupPage.waitForURL('**/inventory.html');

        //     // Save the state explicitly to the root workspace folder
        //     await setupContext.storageState({ path: authPathFile });
        //     await setupContext.close();
        //     console.log('✅ auth.json saved successfully!');
        // }
        //const context = await browser.newContext({ storageState: 'auth.json' });
        // const context = await browser.newContext({ storageState: authPathFile});
        // const page = await context.newPage();
        // await use(page);
        // await context.close();
    },

    //4. API client
    api: async ({ playwright }, use)=>{
        const context = await playwright.request.newContext({ baseURL: 'https://api.example.com'});
        await use(context);
        await (context).dispose();
    },

    //5. Cleanup fixture
    createdOrder: async ({ api }, use)=>{
        const res = await api.post('/orders', {data: {item: 'widget'}});
        const order = await res.json();
        await api.delete(`/orders/${order.id}`)
    },

    //6. Worker-scoped
        dbConnection: [ async ({}, use) => {
            const conn = { query: async (sql: string) => ({ rows: []})}; // stand-in for a real client
            await use(conn);
        }, {scope: 'worker'} ],

    //7. Auto fixture
    // forEachTest: [ async({}, use)=>{
    //     console.log('test starting');
    //     await use();
    //     console.log('test finished');
    // }, { auto: true} ],

    //8. Over-ridding built-in 'context' fixture
    context: async ({ browser }, use)=>{
        const context = await browser.newContext({ viewport: { width: 1920, height: 1080}});
        await use(context);
    }, 

    //9. Paramterized option
    environmentURL: ['https://www.google.com', {option: true}],

});

export { expect } from '@playwright/test';