const playwright = require('playwright');
const POManager = require('../../pageobjects/POManager');
const { Before, After } = require('@cucumber/cucumber');
const { AfterStep, BeforeStep, Status } = require('@cucumber/cucumber');
const path = require('path');
//Before({tags:"@foo"},async function ()
Before(async function () {
  this.count = 0;
this.browser = await playwright.chromium.launch({
    headless: false,             // change to true in CI
    args: ['--start-maximized']
  });

  //const browser = await playwright.chromium.launch({ headless: false, args: ['--start-maximized'] });
  //args: ['--start-maximized'];
this.context = await this.browser.newContext({ viewport: null });
  const page = await this.context.newPage();
  //viewport = null,      // 👈 maximize to screen resolution
  this.page = page;   // ⭐ FIXED: store page globally
  this.poManager = new POManager(this.page);
});

BeforeStep(function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({ path: 'screenshot1.png' });
  }
});

After(function () {
  // Assuming this.driver is a selenium webdriver
  console.log("I am the last to execute");
  //return this.driver.quit();
});