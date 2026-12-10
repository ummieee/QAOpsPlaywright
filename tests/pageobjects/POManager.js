const {DashboardPage} = require('./DashboardPage.js');
const {LoginPage} = require('./LoginPage.js');
const {MyCartPage} = require('./MyCartPage.js');
const {OrdersPage} = require('./OrdersPage.js');
const {OrdersSummaryPage} = require('./OrdersSummaryPage.js');
const {PaymentPage} = require('./PaymentPage.js');
const {ThankYouPage} = require('./ThankYouPage.js');


class POManager{
    constructor(page){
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
