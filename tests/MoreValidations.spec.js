const { test, expect } = require('@playwright/test')
 
test('Popup validations', async ({ page }) => {
  
    await page.goto("https://the-internet.herokuapp.com/");
    //await page.goto("https://www.google.com/");
    await page.getByText('JavaScript Alerts').click();
    // await page.goBack();
    // await page.goForward();
    // await page.reload();
    //await page.pause();
    page.on('dialog',async dialog=>dialog.accept());
    //await page.pause();
    await page.getByText('Click for JS Confirm').click();
    //await page.pause();
    await page.goto("https://the-internet.herokuapp.com/hovers");
    await page.getByRole('img', { name: 'User Avatar' }).nth(1).hover();
    await expect(page.getByText('name: user2')).toContainText('name: user2');
    await page.goto("https://the-internet.herokuapp.com/frames");
    await page.getByRole('link', { name: 'iFrame' }).click();
    await page.locator("div[aria-label='Close'] svg").click();
    const framePage=page.frameLocator("#mce_0_ifr");
    await expect(framePage.locator("body#tinymce")).toBeVisible();
    await expect(framePage.locator("body#tinymce")).toContainText("Your content goes here.");
    console.log(await framePage.locator("body#tinymce").textContent());


    // await framePage.locator("tinymce").clear();
    // await framePage.locator("tinymce").fill("This is SAILESH text");
    // await expect(framePage.locator("tinymce")).toHaveText("This is SAILESH text");
});