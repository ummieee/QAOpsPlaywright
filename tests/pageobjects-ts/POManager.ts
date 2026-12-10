import {Locator, Page, expect} from '@playwright/test';

import { DashboardPage } from "./DashboardPage.ts";
import { OrdersPage } from "./OrdersPage.ts";
import { OrdersSummaryPage } from "./OrdersSummaryPage.ts";
import { PaymentPage } from "./PaymentPage.ts";
import { ThankYouPage } from "./ThankYouPage.ts";
import { LoginPage } from "./LoginPage.ts";
import { MyCartPage } from "./MyCartPage.ts";

export class POManager{
    
    loginPage: LoginPage;
    dashBoardPage: DashboardPage;
    myCartPage: MyCartPage;
    ordersPage: OrdersPage;
    ordersSummaryPage:OrdersSummaryPage;
    paymentPage:PaymentPage;
    thankYouPage:ThankYouPage;


    constructor(page:Page){
        this.loginPage = new LoginPage(page);
        this.dashBoardPage = new DashboardPage(page);
        this.myCartPage = new MyCartPage(page);
        this.ordersPage = new OrdersPage(page);
        this.ordersSummaryPage = new OrdersSummaryPage(page);
        this.paymentPage = new PaymentPage(page);
        this.thankYouPage = new ThankYouPage(page);
    }

    getLoginPage(){
        return this.loginPage;
    }
    getDashBoardPage(){
        return this.dashBoardPage;
    }
    getMyCartPage(){
        return this.myCartPage;
    }
    getOrdersPage(){
        return this.ordersPage;
    }
    getOrdersSummaryPage(){
        return this.ordersSummaryPage;
    }
    getPaymentPage(){
        return this.paymentPage;
    }
    getThankYouPage(){
        return this.thankYouPage;
    }
}
module.exports = {POManager};
