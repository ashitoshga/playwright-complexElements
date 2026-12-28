import { test as setup} from '@playwright/test';
import path from 'path';
import fs from 'fs';

export const authPathFile = path.join(__dirname, 'auth.json')   //Saves the file in the current working dir
// Saves straight to the root folder of your project workspace
//const authPathFile = 'sauceLabAuth.json'; 

setup('Authenticate and save state', async({ page})=>{
    if(fs.existsSync(authPathFile))
    {
        console.log('sauceLabsAuth file exist, skipping the login');
        return;
    }
    else{
        console.log('Creating a fresh session state');
        await page.goto('/');
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await page.waitForURL('**/inventory.html');
        await page.context().storageState({ path: authPathFile });
    }

    
})