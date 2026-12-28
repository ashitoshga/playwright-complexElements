import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  //1.66
  //Enable Visible Matching in Configuration
use:{
  locateOnlyVisible: true,
},
//New update 1.66
//When several rules match, the largest count wins
//Retry rules can be configured at three levels:
// Suite: Default rules for the whole suite.
// Project: Tests in a named project.
// Group: Tests inside a particular group.-->Add into the spec file
//testConfig.retries, testProject.retries, and test.describe.configure({ retries }) now accept a list of rules. 
//Each rule has a count and an optional condition regex matched against the error message.
//Imp: A test that passes only on retry is still flaky

//1. Suite-Level Retries: testConfig.retries
 retries:[
  //Avoid broad patterns in error condition like "/timeout/i" instead prefer crash and network fragments
  { count: 1},    //real bug can be caught keeping retry budget 1
  {count: 2,
    condition: /expect\(locator\)\.tobeVisible\(\) failed/
  },
  {count:2, 
    condition: /tobeVisible/
  },
  { count: 3,     //Render crash via chrome://crash then match the target crashed
    condition: /Target crashed | worker process exited unexpectedly/ 
                //process.exit(1) kills the worker. Match the worker process exited unexpectedly the same way
  },
  { count: 2,
    condition: /net::ERR_CONNECTION_RESET/
              //net::ERR_CONNECTION_RESET on /products 
  },
 ],
 retryStrategy: 'deferred',
//Imagine a regression suite containing hundreds of tests. A few tests fail early, and the framework immediately starts retrying them.
//Those retries can consume execution capacity while other tests are still waiting for their first run.
//With deferred retries, the remaining tests get their initial execution before retries are processed.

  timeout: 20000, // 60 seconds for the entire test
          expect: {
            timeout: 10000, // 10 seconds for assertions
          },

  outputDir : 'test-results/video',        
          
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
     baseURL: 'https://www.saucedemo.com/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
     // Record trace only when retrying a test for the first time.
    trace: 'on',
    

    // Run browser in headless mode.
     headless: false,
    // browserName: 'firefox',
    
        // Capture screenshot after each test failure.
    screenshot: 'on',

  
    // Record video only when retrying a test for the first time.
    //video: 'on',
    
    // Change the default data-testid attribute.
    testIdAttribute: 'data-test-id',
  },

  /* Configure projects for major browsers */
   projects: [
  //     // 1. Define the Authentication Setup Project
  //   {
  //     name: 'setup',
  //     //testMatch: /authentication_multi_users\.setup\.ts/, 
  //     testMatch: /authentication_multi_users_setup/         ,
  //   },

  //1.66
  //Unnecessary server startup: Staging/Prod tests can connect to the deployed application 
  // without starting the local project’s server.
  //cmd flag--> npx playwright test --project=local
  {
    name: 'local',
    webServer: {
      //command: 'npm run start',
      command: 'npx --yes serve "${localhost}" -l 4177',
      url: 'http://localhost:4177',
      reuseExistingServer: !process.env.CI,
    },
    use: { baseURL: 'http://localhost:4177' },
  },

  //cmd flag--> --project=production
  {name: 'production',
    use: { baseURL: 'http://storedemo.testdino.com'},
   },
  
  //1.66
  //Project-Level Retries: testProject.retries
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
        //storageState: 'playwright/.auth/user.json',   //check this if this can be used
      launchOptions: {
          args: ['--start-maximized']
        }
      },
  //     // CRITICAL: This forces the setup project to run and finish first!
  //     dependencies: ['setup'], 

    //1.66--> The rules only apply to tests running under the Chromium project.
      retries:[
        {count: 1},
        {count: 2,
          condition: /Target crashed/
        },
      ],
    
     },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    // /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
