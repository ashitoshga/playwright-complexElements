import{test, expect} from '@playwright/test';

test.beforeEach('close google ads', async({page})=>{
    await page.route(/(googleleads|googleadservices|adsbygoogle|doubleclick)/, Ads=>{
            Ads.abort();
        
        //Playwright does not support comma in regex, so we can use the regex OR operator | to match any of the specified patterns.
        //'googleleads, googleadservice, adsbygoogle, googleleads, doubleclick'
        //Or use glob pattern-->'**/*{doubleclick,googleads,adservice}**'
    })
});

test('Shadow DOM', async({page, context})=>{
    
    // 1. MANDATORY FIRST STEP: Hook the lifecycle before any navigation occurs to handle the shadow DOM Closed elements. 
    // This is done by overriding the attachShadow method to force the shadow DOM to be open.
    //Closed Shadow DOM-->use addinitscript to access the shadow dom elements
    await context.addInitScript(() => {
    const originalAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (options) {
    return originalAttachShadow.call(this, { ...options, mode: 'open' })
        };
    });
    
    await page.goto('https://letcode.in/test');
    await page.locator('a[href="/shadow"]').click();
    const pgTitle = page.getByRole('heading', {level: 1, name: 'Shadow DOM'});
    await expect(pgTitle).toBeVisible();

    const fName = page.locator('input[id="fname"]');
    const lName = page.locator('input[id="lname"]');
    const emailEle = page.locator('input[id="email"]');
    await fName.fill('YourFirsttName');
    await expect(fName).toBeVisible();
    await lName.fill('YourLastName');
    await expect(lName).toBeVisible();
    await emailEle.fill('YourEmail');
    await expect(emailEle).toBeVisible();


    // //Another method to access the shadow dom elements is using the Keyboard keys method
    // //Locate the first shadow DOM open element and then use TAB to move to the next
    // await page.keyboard.press('Tab');
    // await page.waitForTimeout(2000);
    // await page.keyboard.type('Test');
    // await page.keyboard.press('Tab');
    // await page.waitForTimeout(2000);

});

test('Shadow DOM - 2', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', {name: 'Shadow DOM'}).click();
    const myTxt = page.locator('span[slot="my-text"]')
    //directly asserting the text without use of .innerText() method
    expect(myTxt).toContainText(`Let's have some different text!`);
    //const myTxt = await page.locator('span[slot="my-text"]').innerText();
    //console.log(myTxt); 

    const listitems =  page.locator('ul[slot="my-text"] li')
    const allText= await listitems.allInnerTexts();
    for(const item of allText){
        console.log('item text is', item);
    };
});

test('File upload', async ({page})=>{
    await page.goto('https://letcode.in/test');
    await page.locator('a[href="/file"]').click();

    //Method-1: -->.setInputFiles()
    const pgTitle = page.getByRole('heading', {level:1, name:'Upload'});
    expect(pgTitle).toBeVisible();
    await page.locator('input[type="file"]').setInputFiles('test-data-download/some-file.txt');
    const fileUploadMsg = page.locator('.mt-3');
    expect(fileUploadMsg).toContainText('some-file.txt');

    //Removed .then() method and used await to get the innerText of the element and then asserted it using expect
    // await page.locator('.mt-3').innerText().then(el=>{
    //     console.log('File upload text is', el);
    //     expect(el).toContain('some-file.txt');
    // });

    //Method-2: -->.setFiles()
    //Uploading using FileChooser event and using the waitForEvent() method to handle the file upload
    //To be used when Dynamic File Chooser (For Custom UI Buttons) is used instead of the default file input element.

    //Wait for the file chooser event to be triggered when the "Choose a file" button is clicked
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.locator(`span:has-text("Choose a file")`).click(); 

    //Await the Promise to get the file chooser object and then set the files to be uploaded
    const fileChooser = await fileChooserPromise; 
    await fileChooser.setFiles('test-data-download/some-file.txt');
    expect(fileUploadMsg).toContainText('some-file.txt');

    //Method-3: -->Using In-memory buffers
    //In-memory buffers can be used to upload files without having to save them to disk first. 
    // This is useful for testing file uploads in a more controlled environment.
    //It does not create a physical file on your hard drive, nor does it append text to any existing file.
    // The file data exists only inside the RAM of your running test process. 
    // It vanishes as soon as that specific code block finishes executing.

    await page.locator(`span:has-text("Choose a file")`).setInputFiles({
        name: 'some-file.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('This is a text file uploaded using in-memory buffer')
    });
    expect(fileUploadMsg).toContainText('some-file.txt');
})

test('File download', async ({page})=>{
    await page.goto('https://letcode.in/file');
    
    const [downloadfile] = await Promise.all([
         page.waitForEvent('download'),
         page.getByRole('link', {name:'Download Excel'}).click(),
    ]);
    await downloadfile.saveAs('test-data-download/letcode-excel.xlsx');
    expect(downloadfile).toBeTruthy();

    await page.getByRole('link', {name:'Download Text'}).click();
    const [downloadfile2] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', {name:'Download Text'}).click(),
   ]);
   await downloadfile2.saveAs('test-data-download/letcode-text.txt');
   expect(downloadfile2).toBeTruthy();
  
});

test.only("Flay Test - should allow the user to view account details", async ({ page }) => {
//resource: https://rwoll.dev/posts/understanding-flaky-tests-and-avoiding-timeouts-with-playwright
//npx playwright test ElementsPractice-4.spec.ts --project=chromium  --repeat-each=20      
//Repeat the test 20 times to check for flakiness. 


// The test is flaky because the locator used to select the account is not stable and can change between test runs.
// Never use hard timeout it would hide the actual bug

//Reason for flakiness:
//Missing disable attrtibute in the Select element. User can select the value before the list is loaded
//https://pw.rwoll.dev/flaky-submissions/bad.html -->Missing <disabled> attribute

//Adding disabled attribute to the select element, resolves the issue. 
//https://pw.rwoll.dev/flaky-submissions/better.html -->Added 'disabled' attribute
// No need to add Web-First assertion
//In this APP, visiual text is avaialble hence we could use that for the Web-First assertion/
//But when visual text is not present, use Network response from API.

  page.on('console', (m)=>
    console.log("BROWSER:", m.text()));
  
  await page.goto("https://pw.rwoll.dev/flaky-submissions/bad.html");
  //To get rid of the flakkiness, use Web-first assertion
  await expect(page.locator('#status')).toContainText('Loaded');
  await page.locator("text=Choose an Account").selectOption("B-002");   //By this locator only, test is becoming flaky
  //await page.locator('#account-select').selectOption({ label: 'B-002' });
  console.log("Selected account is B-002");
  await expect(page.locator("id=info")).toContainText("Coding Club was started in 1970.");
});


