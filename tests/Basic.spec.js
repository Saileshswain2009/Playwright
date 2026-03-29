const { test, expect } = require('@playwright/test');

test('@Web Google page title', async ({ page }) => {

    await page.goto('https://www.google.com/')

    const pageTitle = await page.title();
    console.log('Page title is : ', pageTitle);

    await expect(page).toHaveTitle('Google');

    const pageUrl = page.url();
    console.log('page URL is ', pageUrl);

    await expect(page).toHaveURL('https://www.google.com/');
    

    await page.close();

}


)
