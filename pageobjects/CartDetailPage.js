class CartDetailPage {
    constructor(page) {
        //this.page = page;
        this.listElement = page.locator("div li");
        // await page.locator("div li").first().waitFor();
        // const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
        // expect(bool).toBeTruthy();
    }
    async productDetails() {
        await this.listElement.first().waitFor();
       return await this.listElement.first().locator("h3:has-text('iphone 13 pro')").isVisible();
         //return bool;
       
    }
}
module.exports = { CartDetailPage };