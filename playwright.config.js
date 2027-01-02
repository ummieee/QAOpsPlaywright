// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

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
  testMatch: ['**/*.spec.js', '**/*.spec.ts'],
  retries: 2,
  //timeouts will be there 30s by default if need to overwrite then follow below
      timeout:40*1000,//rewriting default global timeout
      expect:{ //for assertions validations
        timeout:5000,
      },
      reporter: [
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['junit', { outputFile: 'reports/results.xml' }],
        ['allure-playwright', { resultsDir: 'allure-results' }],
      ],
 
  use: {
// what browser do u want to run?
    browserName:'chromium',/* 'webkit'or 'firefox' */
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
      projects: [
        { name: 'chromium', use: { browserName: 'chromium' } },
        { name: 'firefox', use: { browserName: 'firefox' } },
        { name: 'webkit', use: { browserName: 'webkit' } },
      ],
});
module.exports = config

