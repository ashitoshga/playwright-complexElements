import{test, expect} from '@playwright/test';

test('Test-1: Verify Response and Body', async ({page})=>{


})

//WIP not working
test.only('Test-2: Verify Request', async ({page})=>{
    await page.goto('https://www.amazon.in/')
    // const searchRequest = page.waitForRequest(request =>
    //     // request.url().includes('/api/search') &&
    //     request.url().includes('q=playwright')
    // );

    // const request = await searchRequest;
    // expect(request.method).toBe('GET');

    const responsePromise = page.waitForResponse(response =>
        response.status()===200);
        const response = await responsePromise;
        const responseBody = await response.json();
        console.log(responseBody);
        expect(response.status).toBe(200);
        await page.getByPlaceholder('Search Amazon.in').fill('plawright book');
        await page.locator('#nav-search-submit-button').click();
    
})