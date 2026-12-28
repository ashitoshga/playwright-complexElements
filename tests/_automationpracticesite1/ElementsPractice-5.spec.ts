import{expect, test} from '@playwright/test';

test.only('autosuggestion search test', async({page})=>{
    await page.goto('https://www.google.com');
    await page.getByTitle('Search').pressSequentially('Playwright', {delay:100});
    await page.pause();
})