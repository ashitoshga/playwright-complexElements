import {Page, Locator, test} from '@playwright/test';

async function highlightElement (page:Page, locator:Locator, duration= 3000){
    const element = await locator.elementHandle();
    if (!element) {
        throw new Error('Element not found');
    }
    await page.evaluate((element)=>{
        element.style.border = '2px solid red';
        element.style.backgroundColor = 'yellow';
    }, element);
    await page.waitForTimeout(duration);
}

test('Highlight element', async({page})=>{
    await page.goto('https://wwww.coursera.org/');

    //await expect(page.getByLabel('Explore')).toBeVisible();
    const linkEle = page.getByRole('link', {name: 'Degrees'});
    await highlightElement(page, linkEle, 2000);
    //await page.screenshot({path:'./screenshot'});
    const buttonEle = page.getByRole('button', {name:'Explore'});
    await highlightElement(page, buttonEle, 2000);

})

test.only('Highlight element2', async({page})=>{
  await page.goto('https://ultimateqa.com/complicated-page');
    const captchaText =  await page.locator('#et_pb_contact_form_0')
    .filter({
        has: page.locator('.et_pb_contact_captcha_question'),
    });
   //console.log(text2);
    await captchaText.evaluate((el)=>{
        el.style.border = '2px solid red';
        el.style.backgroundColor = 'yellow';

    })
    await page.waitForTimeout(5000);
})