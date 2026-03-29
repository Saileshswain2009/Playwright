const {test, expect}=require('@playwright/test');
const { log } = require('console');
const { request } = require('http');

test.describe.configure({mode:'serial'});
test.skip('First Playwright test',async ({browser})=>
{
    //chrome - plugins/cookies
   
    const context=await browser.newContext();
    const page=await context.newPage();
    const userName=page.locator('#username');
    const signIn=page.locator("#signInBtn");
    const cardTitles=page.locator(".card-body a");
    page.on('request',request=>console/log(request.url()));
    page.on('response',Response=>console/log(Response.url(),Response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.type("rahulshetty");
    await page.locator("[type='password']").type("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    const allTitles=await cardTitles.allTextContents();
    console.log(allTitles);
});
test('Page Playwright test',async({page})=>
{
    await page.goto("https://google.com");
    //get title -assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});
test('UI Controls',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator('#username');
    await username.fill("omysairam8991@gmail.com");
    await page.locator("#password").type("Ommsairam@3216");
    const signIn=page.locator("#signInBtn");
    const doclink=page.locator("[href*='documents-request']");
    //await signIn.click();
    const dropdown=page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").nth(1).click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
    console.log(await page.locator(".radiotextsty").nth(1).isChecked());
    await page.locator("#terms").click();
    // await page.pause();
    await expect(page.locator("#terms")).toBeChecked();
    // await page.pause();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(doclink).toHaveAttribute("class","blinkingText");
    //await page.pause();
});
test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    await page.pause();
    console.log(await page.locator("#username").inputValue());
 
 });
 test('Page Playwright test1',async({page})=>
{
    await page.goto("https://google.com");
    //get title -assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
    await page.getByRole('combobox').screenshot({path:'combobox.png'});
    page.screenshot({path:'screenshot.png'});

});
 test('Page Playwright test2',async({page})=>
{
    await page.goto("https://google.com");
    //get title -assertion
    // console.log(await page.title());
    // await expect(page).toHaveTitle("Google");
    // await page.getByRole('combobox').screenshot({path:'combobox.png'});
    // page.screenshot({path:'screenshot.png'});
    expect(await page.screenshot()).toMatchSnapshot('google.png');

});
test('Validate Product Selection', async ({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://online.adp.com/signin/v1/?APPID=RDBX&productId=80e309c3-70c6-bae1-e053-3505430b5495&returnURL=https://my.adp.com/&callingAppId=RDBX&TARGET=-SM-https://my.adp.com/%27");
    await page.locator("#input").fill("gdfyfvd");
    await page.locator("#verifUseridBtn").click();
    await page.locator("input[autocomplete='current-password']").fill("test");
    //await page.getByText("Sign in").click();
    await page.getByText('Sign in', { exact: true }).click();
    await expect (page.locator(".leading-sm")).toBeVisible();
});