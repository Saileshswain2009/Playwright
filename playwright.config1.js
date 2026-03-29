// @ts-check
const { defineConfig, devices } = require('@playwright/test');
//import { use } from 'react';
/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests',
  retries: 2,
  //workers: 1,
  timeout: 60 * 1000,
  expect: {
    timeout: 6000
  },
  reporter: 'html',
  projects: [
    {
      name: 'firefox execution',
      use: {
        browserName: 'firefox',
        headless: true,
        viewport: null,
        screenshot: 'on',
        trace: 'on'//on,off,'retain-on-failure
        // args:['--start-maximized']-Maximized window
      }
    },
    {
      name: 'webkit execution',
      use: {
        browserName: 'webkit',
        headless: false,
        ...devices['iPhone 11'],
        //viewport: {width:720,height:900},
        // launchOptions: {
        //   args: ['--start-maximized'], // 👈 open window maximized (Chromium)
        // },
        screenshot: 'only-on-failure',
        trace: 'on-first-retry',//on,off,'retain-on-failure
        video: 'retain-on-failure',
        // args:['--start-maximized']-Maximized window
        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        // @ts-ignore
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        ignoreHTTPSErrors:true,
        permissions:['Geolocation'],
        trace: 'on'
      }
    }
  ]
  // projects: [
  //   {
  //     name: 'chromium',
  //     use: {
  //       launchOptions: {
  //         headless: false,
  //         args: ['--start-maximized'], // <- maximizes window
  //       },
  //     },
  //   },
  // ],
});
module.exports = config;

