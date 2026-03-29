import {test , expect,Locator, Page} from '@playwright/test';
export class CheckOutPage {
    checkOutIcon:Locator;
    countryInput:Locator;
    dropdown:Locator;
    submitButton:Locator;
    page:Page;
    
    constructor(page:Page) {
        this.page = page;
        this.checkOutIcon = page.locator("text=Checkout");
        this.countryInput = page.getByPlaceholder('Select Country');
        this.dropdown = page.locator(".ta-results");
        this.submitButton = page.locator(".action__submit");
        //this.userNameLocator = page.locator(".user__name [type='text']");
        // this.orderConfirmationLocator=page.locator(".hero-primary");
        // this.orderIdLocator=page.locator(".em-spacer-1 .ng-star-inserted");
        // this.ordersButton=page.locator("button[routerlink*='myorders']");
    }
    async asynccheckOutPageDetails(username:string) {
        await this.checkOutIcon.click();
        await this.countryInput.pressSequentially("ind", { delay: 150 })
        const dropdown = this.dropdown;
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await dropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }
        //await expect(this.userNameLocator.first()).toHaveValue(username);
        //await expect(page.locator(".user__name [type='text']")).toHaveText(username);
        await this.submitButton.click();
    }
}
module.exports = {CheckOutPage};