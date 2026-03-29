const {test, expect}=require('@playwright/test');

test('@Web Login Playwright test',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("omysairam8991@gmail.com");
    await page.locator("#userPassword").type("Ommsairam@3216");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);

    
});
