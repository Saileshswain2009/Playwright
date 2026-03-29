import {LoginPage} from './LoginPage';
import {DashboardPage} from './DashboardPage';
import {CartDetailPage} from './CartDetailPage';
import {CheckOutPage} from './CheckOutPage';
import { Page } from '@playwright/test';

export default class POManager {
    loginPage:LoginPage;
    dashboardPage:DashboardPage;
    cardDetailsPage:CartDetailPage;
    checkoutPage:CheckOutPage;
    page:Page;
    constructor(page:Page) {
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