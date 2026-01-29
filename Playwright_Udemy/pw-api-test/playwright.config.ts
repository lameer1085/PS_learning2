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
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    extraHTTPHeaders:{
       authorization: `Token ${process.env.ACCESS_TOKEN}`, // dont need to give the header authorization because of this implement
    }
  },

  globalSetup: require.resolve('./global-setup.ts'),  // mthod inside this will run initially for global project in below likeCounter global project
  globalTeardown: require.resolve('./global-teardown.ts'), // method inside this will run as teardown for the below global project
    

  /* Configure projects for major browsers */
  projects: [
    {name:'setup', testMatch:'auth.setup.ts'}, //auth setup project file (ameer)
    {
      name:'articleSetup',
      testMatch:'newArticle.setup.ts',
      dependencies:['setup']
      ,teardown:'articleCleanUp'
    },
    {
      name:'articleCleanUp',
      testMatch:'articleCleanUp.setup.ts'
    },
    {
      name: 'regression',
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json'  }, // auth setup storage type only added
      dependencies:['setup']  // auth setup dependencies (ameer)
    },
    {
      name:'likeCounter',
      testMatch:"likeCounter.spec.ts",
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json'  },
      dependencies:['articleSetup']
    },
    {
      name:'likeCounterGlobal',
      testMatch:"likeCounterGlobal.spec.ts",
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json'  },
      // this is for global setup and teardown project
    }


   
  
  ],


});
