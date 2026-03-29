class DashboardPage {
    constructor(page)//declare locators
    {
        //this.page = page;  
        this.products = page.locator(".card-body");
        this.productText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
    }
    async searchProductAddCart(productName) {
        const productCard = this.products.filter({
            has: this.productText.filter({ hasText: productName })
        });
        await productCard.locator("text= Add To Cart").click();
    }
    async navigateToCart() {
        await this.cart.click();
    }
}
module.exports = { DashboardPage };