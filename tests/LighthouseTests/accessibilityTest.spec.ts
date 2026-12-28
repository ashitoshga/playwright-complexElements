/*Imports necessary modules and functions: test and expect 
from @playwright/test, writeFileSync from fs, and chromium 
from playwright.*/ 
import { test, expect } from '@playwright/test';
import { writeFileSync } from 'fs';
import { chromium } from 'playwright';

/*Creating a Playwright test named 'Accessibility test 
using Lighthouse'.*/
test('Accessibility test using Lighthouse', async () => {

 //Launches a Chromium browser instance with remote debugging 
 // enabled on port 9222.
  const browser = await chromium.launch({
    args: ['--remote-debugging-port=9222'],
  });
  const { default: lighthouse } = await import('lighthouse');
  
  /* 1. Creating a new browser context and page.
     2. Navigating to the URL 'https://playwright.dev/'. */ 
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://playwright.dev/');

  /* Runs Lighthouse on the current page URL with specified 
     options: remote debugging port, output formats (JSON and HTML), 
     and categories (accessibility and performance).
  */
  const result = await lighthouse(page.url(), {
    port: 9222,
    output: ['json','html'],
    onlyCategories: ['accessibility', 'performance'],
  });

  // Checking if the Lighthouse result is defined
  if (result) {
    // Extracting JSON and HTML reports from the result.
    const jsonReport = Array.isArray(result.report) ? result.report[0] : result.report;
    const htmlReport = Array.isArray(result.report) ? result.report[1] : result.report;
  
    // Writes the JSON and HTML reports to files named 'lighthouse-report.json' 
    // and 'lighthouse-report.html'. 
    writeFileSync('lighthouse-report.json', jsonReport);
    writeFileSync('lighthouse-report.html', htmlReport);

    // Retrieving the accessibility and performance scores from the Lighthouse result
    const accessibilityScore = result.lhr.categories.accessibility.score;
    const performanceScore = result.lhr.categories.performance.score;

    
    // Asserts that both scores are greater than 0.9
    expect(accessibilityScore).toBeGreaterThan(0.9);
    expect(performanceScore).toBeGreaterThan(0.9);

  } else {
    throw new Error('Lighthouse result is undefined');
  }
  
  // Closing the Browser
  await browser.close();
});