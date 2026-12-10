// @ts-check
//import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { permission } from 'node:process';
const { defineConfig, devices } = require('@playwright/test');

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  //timeouts will be there 30s by default if need to overwrite then follow below
  timeout: 40 * 1000,//rewriting default global timeout
  expect: { //for assertions validations
    timeout: 5000,
  },
  reporter: 'html',
  retries: 2,
  workers:10,
  projects: [
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',/* 'webkit'or 'firefox' */
        headless: true,
        screenshot: 'on',
        trace: 'on',// on, off, retain-on-failure
      }
    },

    // {
    //   name: 'chrome',
    //   use: {
    //     browserName: 'chromium',/* 'webkit'or 'firefox' */
    //     headless: false,
    //     screenshot: 'on', //'only-on-failure'
    //     trace: 'on',// on, off, retain-on-failure
    //     ignoreHttpsErrors:true,
    //     Permissions:['geolocation'],
    //     video:'retain-on-failure',
    //     //viewport: {width:720, height:720},
    //     //...devices['iPhone 14 Pro Max'],
    //   }
    // }
  ]
  /* Configure projects for major browsers */
});
module.exports = config

