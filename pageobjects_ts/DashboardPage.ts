import {test , expect, Locator,Page} from '@playwright/test';
export class DashboardPage {
    products:Locator;
    productText:Locator;
    cart:Locator;
    page:Page;
    constructor(page:Page)//declare locators
    {
        this.page = page;  
        this.products = page.locator(".card-body");
        this.productText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
    }
    async searchProductAddCart(productName:string) {

        await this.productText.first().waitFor();
        const titles = await this.productText.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async navigateToCart() {
        await this.cart.click();
    }
}
module.exports = { DashboardPage };