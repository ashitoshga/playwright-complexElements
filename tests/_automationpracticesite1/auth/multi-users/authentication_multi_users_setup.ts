import { test as setup } from '@playwright/test';
import path from 'path';

export const authDir = path.join(__dirname, 'auth');

const users = 
[
    {userName: 'standard_user', file: 'standard_user.json'},
   // {userName: 'locked_out_user', file: 'locked_out_user.json'},
    {userName: 'problem_user', file: 'problem_user.json'},
    {userName: 'performance_glitch_user', file: 'performance_glitch_user.json'},
    {userName: 'error_user', file: 'error_user.json'},
    {userName: 'visual_user', file: 'visual_user.json'},
];

for (const user of users)
{
    setup(`authenticate as ${user.userName}`, async({ page })=>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill(user.userName);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');
    await page.context().storageState( { path: path.join(authDir, user.file)});
    //This produces auth/standardUser.json, auth/problemUser.json, auth/perfGlitchUser.json.
    })
}
