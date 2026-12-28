import{expect, test} from '@playwright/test';

test('File upload and download test', async ({ page }) => {
    test.setTimeout(90000); // 90 seconds for this specific test
  // Navigate to the file upload/download example page
  await page.goto('https://the-internet.herokuapp.com/upload');

  // Upload a file
  const filePath1 = 'tests/examples/error-context.md';
   //const filePath2 = 'tests/examples/IMG-20170912-WA0005.jpg';
    //const filePath3 = 'tests/examples/Install SanDisk Software for Mac.dmg';
  await page.setInputFiles('input#file-upload', [filePath1, /*filePath2, filePath3*/]);
  await page.click('input#file-submit');

  // Verify the file upload was successful
  const uploadedFileName = await page.textContent('div#uploaded-files');
  expect(uploadedFileName).toContain('error-context');
  // .toBe('error-context');






  // Navigate to the file download example page
  await page.goto('https://the-internet.herokuapp.com/download');

  // Download a file
  const [ download ] = await Promise.all([
    page.waitForEvent('download', {timeout:70000}),
    //page.click('a[href="some-file.txt"]') // Replace with an actual file link on the page
    page.locator('a', { hasText: 'excelParaValidar.xlsx' }).click()
  ]);

  // Save the downloaded file to a specific path
  console.log(await download.path());
  console.log(await download.suggestedFilename());
  
  const downloadPath = await download.path();
  expect(downloadPath).not.toBeNull();
});