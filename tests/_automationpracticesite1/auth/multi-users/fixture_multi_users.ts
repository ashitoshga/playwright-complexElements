import path from 'path';
import { test as base, Page } from '@playwright/test';
//import { authDir }  from '../multi-users/authentication_multi_users_setup';

const authDir = path.join(__dirname, 'auth');

type Fixtures = {
    standard_userPage: Page;
    problem_userPage: Page;
    loginAs: (userName: string, password: string) => Promise<Page>;
}
export const test = base.extend<Fixtures>
({
    standard_userPage: async({ browser }, use)=>{
        const context = await browser.newContext({ storageState: path.join(authDir, 'standard_user.json'),});
        const newpg = await context.newPage();
        await use(newpg);
        await context.close();
    },

    problem_userPage: async({ browser }, use)=>{
        const context = await browser.newContext({ storageState: path.join(authDir, 'problem_user.json'),});
        const newpg = await context.newPage();
        await use(newpg);
        await context.close();
    },
    //This is fine and very readable for 2–4 known roles (admin/standard/guest, etc.) — 
    // one named fixture per role, one file per role.

    //For one-off user no need to create a separate user.json file 
    // instead execute the login steps in the fixture 
    // and use this fixture directly into the spec.ts file

    loginAs: async({ browser }, use)=> {
        const loginFixture = async (userName: string, password: string): Promise<Page> => {
            const context = await browser.newContext();
            const newPg = await context.newPage();
            await newPg.goto('https://www.saucedemo.com/');
            await newPg.getByPlaceholder('Username').fill(userName);
            await newPg.getByPlaceholder('Password').fill(password);
            await newPg.getByRole('button', { name: 'Login' }).click();
            await newPg.waitForURL('**/inventory.html');
            return newPg;
        };
        await use(loginFixture);
    },
})