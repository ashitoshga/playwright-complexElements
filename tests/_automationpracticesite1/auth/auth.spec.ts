import path from 'path';
import { test, expect} from '@playwright/test';


// Looks for 'auth.json' in your root folder location matching the setup file
//const authPathFile = 'sauceDemoAuth.json'; 
const authPathFile = path.resolve('sauceLabAuth.json'); 
test.use({ storageState: authPathFile });


test('Skip the login and use sauceDemoAuth file', async({ page})=>{
    //await page.goto('/');     //No need to go to the login page again, directly go to the desired page skipping login pg
    await page.goto('/inventory.html')
    await expect(page.locator('.app_logo')).toContainText('Swag Labs');
})