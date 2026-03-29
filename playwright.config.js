// @ts-check
const {defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  timeout: 60 * 1000,
  expect:{
    timeout: 6000
  },
  reporter:'html',
  use: { 
    browserName:'chromium',
    headless:false,
    viewport:null,
    screenshot:'on',
    trace:'on'//on,off,'retain-on-failure
   // args:['--start-maximized']-Maximized window
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    // @ts-ignore
  },

 projects: [
    {
      name: 'chromium',
      use: {
        launchOptions: {
          headless: false,
                   args: ['--start-maximized'], // <- maximizes window
        },
      },
    },
  ],

});
module.exports=config

