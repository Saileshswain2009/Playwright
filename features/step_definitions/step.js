const { Given, When, Then } = require('@cucumber/cucumber')
//const {POManager} = require('../../pageobjects/POManager');
const { expect } = require('@playwright/test');
//const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    //const browser=await playwright.chromium.launch();
    //const browser = await playwright.chromium.launch({ headless: !this.parameters.headed });

    //const products = this.page.locator(".card-body");
    //const loginPage = this.pOManager.getLoginPage();
    const loginPage = this.pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);
});

When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const dashboardPage = this.pOManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (username) {
    // Write code here that turns the phrase above into concrete actions
    const cardDetailsPage = this.pOManager.getCarddetailsPage();
    await cardDetailsPage.productDetails();
    const isPresent = await cardDetailsPage.productDetails();
    expect(isPresent).toBeTruthy();
    const checkoutPage = this.pOManager.getCheckoutPage();
    await checkoutPage.asynccheckOutPageDetails(username);
});

When('Enter valid details and Place the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    this.orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();// ⭐ save globally
    console.log("Order ID: ", this.orderId);
    //await page.locator("text=  ORDERS").click();
    await this.page.locator("button[routerlink*='myorders']").click();
    //await page.pause();
    await this.page.locator(".table-bordered tbody tr").first().waitFor();
    const rows = this.page.locator(".table-bordered tbody tr");
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (this.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
});

Then('Verify order in present in the OrderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderIdDetails = await this.page.locator(".col-text").textContent();
    expect(this.orderId.includes(orderIdDetails)).toBeTruthy();
    // await this.browser.close();
});

Given('a login to Ecommerce2 application with {string} and {string}', { timeout: 100000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    const userName = this.page.locator('#username');
    const signIn = this.page.locator("#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await userName.type(username);
    await this.page.locator("[type='password']").type(password);
    await signIn.click();
});

Then('Verify Error message is displayed', async function () {
    // Write code here that turns the phrase above into concrete actions
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});
/*await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await userName.type("rahulshetty");
await page.locator("[type='password']").type("learning");
await signIn.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText("Incorrect");*/