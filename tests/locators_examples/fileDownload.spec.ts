import { test, expect } from '@playwright/test';
//import * as path from 'path';

test("Download a single file", async ({page}) =>{

   await page.goto('https://practice.expandtesting.com/download');
   const downloadEventPromise = page.waitForEvent('download');
   await page.getByRole('link', {name:'some-file.txt'}).click();

   //Sometime google ad pops up and covers the full page which fails the test
   //Two ways to handle-->
   //1. Block the particular req that triggers the ad event
   //2. Use Playwright built-in "addLocatorHandler()" method

   //1st Method:
   await page.route('**/*googleads*/**', route => {
      route.abort();
   })
   await page.route('**/static.googlesyndication*/**', route => {
      route.abort();
   })

   const downloadFile = await downloadEventPromise;
   //const adElement = page.locator('#dismiss-button-element');
   const fileName = downloadFile.suggestedFilename();
   await downloadFile.saveAs(`./test-data-download/${fileName}`);
   await expect(downloadFile.path()).resolves.toBeTruthy();
   await page.waitForTimeout(10000);
})


test.only('Download a single file opened in a new tab', async({page}) => {
   await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');
   //Check generatePDFFile() function in the page source code, it opens a new tab with the PDF file to be downloaded.
  
   await page.locator('#generatePdf').click();
   const [downloadEvent] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button').filter({ hasText: /^Download PDF File$/i }).click(),
   ]);
   const downloadFile = await downloadEvent;
   //const fileName = await downloadEvent.suggestedFilename() || 'test.pdf';
   const filename = await downloadEvent.suggestedFilename();
   //console.log("SUGGESTED FILENAME:", downloadFile.suggestedFilename());
   await downloadFile.saveAs('./test-data-download/' + filename);
   const downloadFilePath = await downloadFile.path();
   expect(downloadFilePath).toBeTruthy();
   
   //await newPage.getByRole('button').filter({ hasText: 'Download' }).isVisible();
   
   //const downloadEvent = await newPage.waitForEvent('download');
   //await newPage.getByRole('button').filter({ hasText: 'Download' }).click();
   //await downloadEvent.saveAs('./test-data-download/test.pdf');

   //sugestedFilename() will not work here as the file is opened in a new tab, 
   // so we need to get the new page and then get the download event from that page.
   //await downloadEvent.path();
   //downloadEvent.suggestedFilename();
   //await downloadEvent.saveAs('./test-data-download/' + fileName);
   //await expect(downloadEvent.path()).resolves.toBeTruthy();
 

})