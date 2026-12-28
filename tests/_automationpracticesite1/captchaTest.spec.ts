import {test, expect} from '@playwright/test';

test('summation captcha', async({page})=>{
    //Read two integers and then sum and fill the summation value
    await page.goto('https://ultimateqa.com/complicated-page');
    // There are 3 contact forms on this page (et_pb_contact_form_0, _1, _2)
    const form = page.locator('#et_pb_contact_form_0');
    // 1. Read the captcha question text, e.g. "5 + 2 ="
    const questionText = await form.locator('.et_pb_contact_captcha_question').innerText();
    //match() returns an array containg strings
    //reg expression:
    //"(\d)" --> equivalent to [0-9]
    //"+" --> equivalent to one or more
    //"\s*" --> quivalent to zero or <space> e.g. 5+2, 5 + 2 

    const match = questionText.match(/(\d+)\s*\+\s*(\d+)/);
    if(!match){
        throw new Error(`Could not parse the captcha: "${questionText}"`);
    }
    //sum two numbers
    //parseInt() converts a string into a number
    const answer = parseInt(match[1],10) + parseInt(match[2], 10);
    //So against the string "5 + 2 =", this matches "5 + 2" and produces:
    //match[0] // "5 + 2"  (the full match)
    //match[1] // "5"      (first capture group)
    //match[2] // "2"      (second capture group) 
    console.log(answer.toString());
    //toString() converts a number into a string
    await form.locator('textarea[id^="et_pb_contact_message"]').fill(answer.toString());


    //Instead of filter() use the locator chaining
    // const form = page.locator('#et_pb_contact_form_0').filter({
    //     has: page.locator('.et_pb_contact_captcha_question'),
    // });
   //console.log(text2);
    // await captchaText.evaluate((el)=>{
    //     el.style.border = '2px solid red';
    //     el.style.backgroundColor = 'yellow';
    // })
    await page.waitForTimeout(5000);
    //How to use locator.evaluate()
    //const result = await page.getByTestId('myId').evaluate((element, [x, y]) => {
    //return element.textContent + ' ' + x * y;}, [7, 8]);
    //console.log(result); // prints "myId text 56"
});

test('summation captch-2', async({ page })=>{
    //the input carries data-first_digit and data-second_digit attributes with the actual numbers already in the DOM 
    //don't even need to parse the visible text/regex at all:
    await page.goto('https://ultimateqa.com/complicated-page');
    const form = page.locator('#et_pb_contact_form_0');
    const captchaInput = form.locator('input.et_pb_contact_captcha');
    const firstDigit = await captchaInput.getAttribute('data-first_digit');
    const secondDigit = await captchaInput.getAttribute('data-second_digit')
    const answer = parseInt(firstDigit!,10)+parseInt(secondDigit!, 10);
    console.log(answer)
    await captchaInput.fill(answer.toString());
});

test('Solve the captcha and Fill the first form', async ({ page })=>{
    await page.goto('https://ultimateqa.com/complicated-page');
    //await page.getByLabel('et_pb_contact_name_0').fill('Test1_Name'); //Labels can not be used to fill
    await page.locator('#et_pb_contact_name_0').fill('Test1_Name'); 
    await page.locator('#et_pb_contact_email_0').fill('Test1@email.com');
    await page.locator('#et_pb_contact_message_0').fill('Test1_Messageame');
    const form = page.locator('#et_pb_contact_form_0');
    const captchaInput = form.locator('input.et_pb_contact_captcha');
    const firstDigit = await captchaInput.getAttribute('data-first_digit');
    const secondDigit = await captchaInput.getAttribute('data-second_digit')
    const answer = parseInt(firstDigit!,10)+parseInt(secondDigit!, 10);
    console.log(answer);
    await captchaInput.fill(answer.toString()); 
    await form.getByRole('button', {name:'Submit'}).click();
    const msg = form.locator('.et-pb-contact-message p')
    //await msg.getByText('Thanks for contacting us');
    .filter({hasText:'Thanks for contacting us'});
    await expect(msg).toBeVisible();
});
