import { test, expect } from '@playwright/test';
import path from 'path';
import * as fs from 'fs';

test("Upload a single file", async ({page})=>{
    await page.goto('https://practice.expandtesting.com/upload');
    await page.waitForURL('https://practice.expandtesting.com/upload');
    const filePath = '/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download/some-file.txt';
    await page.setInputFiles('input[type="file"]', filePath);
    await page.getByRole('button', { name: 'Upload' }).click();
    await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
    await expect(page.locator('h1')).toContainText('File Uploaded!');
})


test.only("Upload multiple files", async({page})=>{
  page.goto('https://blueimp.github.io/jQuery-File-Upload/');
  await page.waitForURL('https://blueimp.github.io/jQuery-File-Upload/');
  const filePath1 = './test-data-download/AWS_Modernize a Cloud Architecture.png';
  const filePath2 = './test-data-download/AWS_Modernize a Cloud Architecture.png';

  await page.setInputFiles('input[type="file"]', [filePath1, filePath2]);

  // Define the row using the filename, then look inside that row for the checkbox element.
    //you must separate the row locator from the checkbox locator. 
  const targetName = "AWS_Modernize a Cloud Architecture.png";
  const targetRow = page.locator('tbody.files tr').filter({hasText : targetName}).first();
  expect(targetRow.getByText(targetName)).toBeVisible();
  await page.getByText('Start upload').click();
  expect(page.getByRole('button', {name:'Delete'})).toBeVisible();
  expect(page.locator('p.name')).toContainText(['AWS_Modernize a Cloud Architecture.png', 'AWS_Modernize a Cloud Architecture.png']);

  //Delete the uploaded files
  const checkbox = targetRow.locator('input[type="checkbox"].toggle');
  await checkbox.check();


  expect(checkbox).toBeChecked();
  await targetRow.getByRole('button', {name:'Delete'}).click();

});

//WIP--Not working, need to check the drag and drop functionality
test("Upload a single file using drag and drop", async ({page}) =>{
  await page.goto('https://blueimp.github.io/jQuery-File-Upload/');
  const filePath = './test-data-download/AWS_Modernize a Cloud Architecture.png';
  await page.dispatchEvent('input[type="file"]', 'drop')


})

test('Upload test2', async ( {page} ) => {
    await page.goto('https://commitquality.com/practice-file-upload');
    
    try {
    const filePath = '/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download1/some-file1.txt';
    //To delete the file 
    //fs.unlinkSync(filePath))
    if(fs.existsSync(filePath))
    {
        console.log("file exists")
    }
    else{
        console.log("file not exist")
    }
    await page.setInputFiles('input[type="file"]', filePath);
    await page.getByRole('button', {name : 'Submit'}).click({timeout:5000});
    } 
    finally {
    page.on('dialog', async (dialog) => {
    expect(dialog).toContain('file uploaded');
    dialog.accept();

    })

    }

});


//This test is getting timeout error because the upload msg is not coming as a new popup, it is coming as a dialog box. 
// So we need to handle it using page.on('dialog') event handler. Refer above test case for the same.

// test("Upload a single file testcase 2", async ({page}) => {
//     await page.goto('https://commitquality.com/practice-file-upload')
//     await page.waitForURL('https://commitquality.com/practice-file-upload');
//     const filePath = '/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download/some-file.txt';
//     await page.setInputFiles('input[type="file"]', filePath);
//     //const fileUploadPromise = page.waitForEvent('filechooser');
//     //await page.locator('input[type="file"]').click();
//     //const fileChooser = await fileUploadPromise;
//     //await fileChooser.setFiles(filePath);
//    // await page.waitForTimeout(3000);


//     //await page.setInputFiles('input[type="file"]', "/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download/some-file.txt");
//     //await page.getByTestId('file-input').setInputFiles('/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download/some-file.txt');
//     //await page.locator('#file-input').click();
//     //await page.locator('#file-input').setInputFiles('/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/test-data-download/some-file.txt');
//     //await page.locator('#file-input').click();
//     // await page.waitForTimeout(2000);
//     await page.waitForTimeout(9000);
//     await page.getByRole('button', {name: 'Submit'}).waitFor({state: 'visible'});
//     await page.getByRole('button', {name: 'Submit'}).waitFor({state: 'attached'});

//      await page.getByRole('button', {name: 'Submit'}).click({force: true});
//      await page.waitForTimeout(9000);
//     // await page.locator('input[type="file"]').setInputFiles([]);
//     const popup = page.waitForEvent('popup');
//     //await expect(popup).toContain('File Uploaded!');
//     await popup.then(async (message) => {
//         message.textContent('File Uploaded!');
//     })
//     //handiling popup alert message
//     page.on('dialog', async(dialog) => {
//         console.log('Dialog message is:', dialog.message)
//         await dialog.accept();
//     })

// })

