import{ test, Page, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

//Create a upload file and download file folder in the project root directory and add some files to it for testing
const dataDir = path.join(__dirname, 'test-data-download');
const sampleFile = path.join(dataDir, 'upload-sample.txt');
const largeFile = path.join(dataDir, 'A Practical Guide to Testing in DevOps - Katrina Clokie.pdf');
const textContent = 'This is a sample text file for testing file upload and download functionality.';

test.beforeAll(()=>{

//Create the test-data-download folder if it doesn't exist
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
};

// Create the upload-sample.txt file if it doesn't exist
if (!fs.existsSync(sampleFile)) {
    fs.writeFileSync(sampleFile, textContent);
};
});

test.beforeEach('Open the landing page', async( { page })=>{
    await page.goto('https://demo.testautomationtv.com/practice');
    const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({hasText:cardName});
    const  checkboxesRadiosCard = practiceCard('File upload & download', page);
    //Open the card
    await checkboxesRadiosCard.click();
    await expect(page).toHaveURL(/file-demo/);
});

test.only('ImprovedFile Download Testing', async({page})=>{

    const downloadLinks = [
        { linkText: 'Download Text', fileName: 'sample.txt', savePath: 'test-data-download/sample.txt' },
        { linkText: 'Download CSV', fileName: 'test-data.csv', savePath: dataDir + '/test-data.csv' },
        { linkText: 'Download PDF', fileName: 'empty.pdf', savePath: dataDir + '/empty.pdf' }
    ];

    for (const { linkText, fileName, savePath} of downloadLinks) {
        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('link', {name: linkText}).click();
        const downloadFile = await downloadPromise;
        expect(downloadFile.suggestedFilename()).toBe(fileName);
        await downloadFile.saveAs(savePath);
        expect(downloadFile).toBeTruthy();
        expect(fs.existsSync(savePath)).toBe(true);
        expect(fs.statSync(savePath).size).toBeGreaterThan(0);
    };

    //Another way to download and save per test using testInfo.outputPath() to save the file in a unique path per test:
    // for (const d of downloadLinks) {
    // test(`downloads ${d.fileName}`, async ({ page }, testInfo) => {
    //   const downloadPromise = page.waitForEvent('download');   // listen first
    //   await page.getByRole('link', { name: d.linkText }).click();
    //   const download = await downloadPromise;
    //   expect(download.suggestedFilename()).toBe(d.fileName);
    //   const savedTo = testInfo.outputPath(d.fileName);          // unique per test
    //   await download.saveAs(savedTo);
    // });
    // };
});


test.describe('Improved File Upload Testing', ()=>{

    const uploadBtn = (page:Page)=>page.getByRole('button', { name: 'Upload File' });
    const inputFile = (page:Page)=>page.locator('#file-input');

    test('shows an alert when no file is selected and upload button is clicked', async({page})=>{
        //const dialogPromise = page.waitForEvent('dialog');
        const dialogPromise = page.once('dialog', dialog1=>{
            console.log('dialog1',dialog1.message());
            dialog1.accept();
        });
        await uploadBtn(page).click();
    });

    test('shows file details after selecting a file', async({page})=>{
        await inputFile(page).setInputFiles(sampleFile);
        await expect(page.locator('#file-name')).toHaveText('upload-sample.txt');
        await expect(inputFile(page)).toHaveAttribute('accept', '.txt,.pdf,.png,.jpg,.jpeg,.csv');
        await expect(page.locator('#file-size')).toHaveText(/B/); // Check if file size ends with 'B'
    });

    test('replace the selected file', async({page})=>{
        await inputFile(page).setInputFiles(sampleFile);
        await expect(page.locator('#file-name')).toHaveText('upload-sample.txt');
        //await inputFile(page).setInputFiles([]);   // Remove the file
        await page.locator('#remove-file').click();  // Click the remove button
        await expect(page.locator('#file-name')).toBeHidden();
        await inputFile(page).setInputFiles(sampleFile);
        await expect(page.locator('#file-name')).toHaveText('upload-sample.txt');
    });
    
    test('Upload a file larger than 2 MB', async({page})=>{
        const popupDialog2 = page.once('dialog', dialog2=>{
        console.log(dialog2.message());
        dialog2.accept();
        });

        //build a large file for testing
        await inputFile(page).setInputFiles(
            {
                name: 'large-file.txt',
                mimeType: 'text/plain',
                buffer: Buffer.alloc(3 * 1024 * 1024, 'a') // 3 MB 
            }
        );

        //OR--> Upload a large file from the test-data-download folder
        //Important: Wait for the dialog to appear before setting the input files, 
        // otherwise the dialog may not be captured correctly.
        await inputFile(page).setInputFiles(largeFile);
       
    });

     test('uploads a valid file successfully', async ({ page }) => {
        await inputFile(page).setInputFiles(sampleFile);
        await uploadBtn(page).click();
        await expect(page.locator('.alert-success')).toContainText('uploaded successfully!');
        await expect(page.locator('.alert-success')).toBeVisible();
     });
});

test.describe('File Download and Upload Testing', ()=>{

test('File Download Testing', async({page})=>{
    
    //Dowanload 'sample.txt' file from the page-->
    // Start waiting for download
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download Text' }).click();

    // Wait for download to start
    const downloadFile = await downloadPromise;

    // Verify download
    expect(downloadFile.suggestedFilename()).toBe('sample.txt');

    // Save downloaded file
    await downloadFile.saveAs('test-data-download/sample.txt');
    expect(downloadFile).toBeTruthy();

    //Another way to download file using Promise.all-->

    // const [downloadfile] = await Promise.all([
    //     page.waitForEvent('download'),
    //     page.getByRole('link', { name: 'Download Text' }).click()
    // ]);
    // await downloadfile.saveAs('test-data-download/some-file.txt');
    // expect(downloadfile).toBeTruthy();


    async function downloadFileAndVerify(page:Page, downloadLinkText:string, expectedFileName:string, savePath:string){
        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('link', {name: downloadLinkText}).click();
        const downloadFile = await downloadPromise;
        expect(downloadFile.suggestedFilename()).toBe(expectedFileName);
        await downloadFile.saveAs(savePath);
        expect(downloadFile).toBeTruthy();
    };
    await downloadFileAndVerify(page, 'DownLoad CSV', 'test-data.csv', 'test-data-download/test-data.csv');
    await downloadFileAndVerify(page, 'Download PDF', 'empty.pdf', 'test-data-download/empty.pdf');

});

test.only('File Upload Testing', async({page})=>{
    
//Check the error message when no file is selected and upload button is clicked
    await test.step('Check the error message when no file is selected and upload button is clicked', async()=>{
    await page.getByRole('button', { name: 'Upload File' }).click();
    //const popupPromise = await page.waitForEvent('popup');
    const popupDialog1 = page.once('dialog', dialog1=>{
        //console.log(`Dialog message: ${dialog1.message()}`);
        console.log(dialog1.message());
        dialog1.accept();
    });
    });

//Check file name, file type and size before uploading
    await test.step('Check file name, file type and size before uploading', async()=>{
    const inputFile = page.locator('#drop-area #file-input');
    await inputFile.setInputFiles('test-data-download/sample.txt');
    const fileName = page.locator('#file-name');
    const fileNameText = await page.locator('#file-name').innerText();
    const fileSizeText = await page.locator('#file-size').innerText();
    console.log(`File Name: ${fileNameText}`);
    console.log(`File Size: ${fileSizeText}`);      //(49 B)
    expect(fileNameText).toBe('sample.txt');
    const fileSizeInString = fileSizeText.replace(/[^0-9]/g, '');    // Replace non-digits with an empty string to convert "(49 B)" into "49"
    console.log(`File Size in String: ${fileSizeInString}`);    
    const fileSizeInBytes = parseInt(fileSizeInString);
    console.log(`File Size in Bytes: ${fileSizeInBytes}`);      //49
    expect(fileSizeInBytes).toBeLessThan(2000); // Assuming the file size is less than 2000 bytes
    await expect(inputFile).toHaveAttribute('accept', '.txt,.pdf,.png,.jpg,.jpeg,.csv'); // Check file type
    await expect(inputFile).toHaveAttribute('name', 'file'); // Check if file input has name attribute
    await expect(inputFile).toHaveAttribute('id', 'file-input'); // Check if file input has id attribute
    
    //Another way to remove the uploaded file from the input field and re-upload the file
    await page.locator('#file-input').evaluate((input:HTMLInputElement)=> input.value = '');
    await inputFile.setInputFiles('test-data-download/sample.txt');
    await page.getByRole('button', { name: 'Upload File' }).click();

    //remove the uploaded file from the input field and verify that the file name is hidden
    //await page.locator('#remove-file').click();
    expect(fileName).toBeHidden();

    //re-upload the file and verify the file name, file type and size
    await inputFile.setInputFiles('test-data-download/sample.txt');
    await expect(fileName).toHaveText('sample.txt');
    expect(fileSizeInBytes).toBeLessThan(2000);
    });
    });

//Upload the file larger than 2MB and verify the error message
test('Upload the file larger than 2MB and verify the error message', async({page})=>{
    await page.reload();
        const popupDialog2 = page.once('dialog', dialog2=>{
        console.log(dialog2.message());
    });
    const inputFile = page.locator('#drop-area #file-input');
    await inputFile.setInputFiles('test-data-download/Signed_S13_Form_208_S13208O8R1611251200003_e2c7555f-31c8-4f28-b6af-e6fa6aeaa15f_Form8S132.pdf');
    });

//Upload the file and verify the success message
test('Upload the file and verify the success message', async({page})=>{
    await page.reload();
    const inputFile = page.locator('#drop-area #file-input');
    await inputFile.setInputFiles('test-data-download/sample.txt');
    await page.getByRole('button', { name: 'Upload' }).click();
    //await expect(page.getByRole('alert')).toContainText('File uploaded successfully!');
    await expect(page.locator('.alert-success')).toContainText('uploaded successfully!');    
    });
});
