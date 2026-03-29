import { test, expect, Page } from '@playwright/test';
import POManager from '../pageobjects_ts/POManager';
import { customTest } from '../utils_ts/test-base';
//JSON->STRING->JS Object
const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));

for (const [i, data] of dataset.entries()) {
    //dataset.forEach((data, i) => {
    //for(const data of dataset)
    test(`Login Playwright test for ${data.productName}(#${i + 1})`, async ({ page }) => {
        const poManager = new POManager(page);
        const products = page.locator(".card-body");
        const loginPage = poManager.getLoginPage();
        //await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();
        const cardDetailsPage = poManager.getCarddetailsPage();
        await cardDetailsPage.productDetails();
        const isPresent = await cardDetailsPage.productDetails();
        expect(isPresent).toBeTruthy();
        const checkoutPage = poManager.getCheckoutPage();
        await checkoutPage.asynccheckOutPageDetails(data.username);
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        let orderId: any;
        orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);
        //await page.locator("text=  ORDERS").click();
        await page.locator("button[routerlink*='myorders']").click();
        await page.pause();
        await page.locator(".table-bordered tbody tr").first().waitFor();
        const rows = page.locator(".table-bordered tbody tr");
        const rowCount = await rows.count();
        for (let i = 0; i < rowCount; i++) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        // const orderIdDetails=await page.locator(".col-text").textContent();
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
        //await page.pause();
    });

    customTest(`Web Login Playwright- ${data.productName}(#${i + 1})`, async ({ page, testDataForOrder }) => {
        const poManager = new POManager(page);
        // const username = "omysairam8991@gmail.com";
        // const password = "Ommsairam@3216";
        // const productName = "iphone 13 pro";
        const products = page.locator(".card-body");
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();
        const cardDetailsPage = poManager.getCarddetailsPage();
        await cardDetailsPage.productDetails();
        const isPresent = await cardDetailsPage.productDetails();
        expect(isPresent).toBeTruthy();
        const checkoutPage = poManager.getCheckoutPage();
    });
}