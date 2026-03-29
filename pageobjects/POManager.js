const {LoginPage}=require('../pageobjects/LoginPage');
const {DashboardPage}=require('../pageobjects/DashboardPage');
const {CartDetailPage}=require('../pageobjects/CartDetailPage');
const {CheckOutPage}=require('../pageobjects/CheckOutPage');

class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cardDetailsPage = new CartDetailPage(this.page);
        this.checkoutPage = new CheckOutPage(this.page);
    }
    getLoginPage()
    {
        return this.loginPage;
    }
    getDashboardPage()
    {
        return this.dashboardPage;
    }
    getCarddetailsPage()
    {
        return this.cardDetailsPage;
    }
    getCheckoutPage()
    {
        return this.checkoutPage;
    }
}
module.exports=POManager;