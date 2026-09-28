import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**npx 
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,//false(series), true(parallel)
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 2,//worker or threads
  // workers: process.env.CI ? 9 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    
    // Sets a standard 1080p desktop resolution for every single test
    // viewport: { width: 1920, height: 1080 },
    // headless: false,
    
    /* --- 🕵️‍♂️ THE SECRET MENU ITEM --- */
    // Tells Playwright's getByTestId() to look for a different attribute!
    // testIdAttribute: 'data-qa',//default data-testid

    /* --- 🕵️‍♂️ VIGNES'S VISUALIZATION TOOLS --- */
    // 1. The Snapshot: Takes a picture the exact millisecond a test fails.
    //screenshot: 'only-on-failure', 
    //screenshot: 'on', 
    
    // 2. The Game Tape: Saves a video of the run, but only keeps it if the test fails (saves hard drive space!).
    // video: 'retain-on-failure', 
    // video: 'on',

    // 3. The Crime Scene: Grabs full network/DOM logs. 
    // (I changed this from 'on-first-retry' to 'retain-on-failure' so you get the data on the VERY first failure, no retry needed).
    trace: 'retain-on-failure', 
  },
 
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
    ,

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: {...devices['iPhone 15']},
    // }
// ,
    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // }
    // ,
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
  
});
