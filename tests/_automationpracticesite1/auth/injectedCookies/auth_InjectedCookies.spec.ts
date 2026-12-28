import path from 'path';
import { test, expect} from '@playwright/test';

test('Skip the login and test with injected tokens', async({ page})=>{
    await page.goto('/');
        await page.context().addCookies([
        {
            name: 'session-username',
            value: 'standard_user',
            domain: 'www.saucedemo.com',
            //domain: '.saucedemo.com',     //this will also work
            path: '/'
        }
    ]);
    await page.goto('/inventory.html');
    await expect(page.locator('.app_logo')).toContainText('Swag Labs');
})