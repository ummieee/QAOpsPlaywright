const { Given, When, Then } = require('@cucumber/cucumber');
const {chromium} = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager.js');
// const dataSet = JSON.parse(JSON.stringify(require("../../utils/testdata.json")));

Given('login to the Ecommerce application {string} and {string}', {timeout:100*1000},async function (username, password) {

  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
});

When('add {string} to the cart', {timeout:100*1000},async function (productName) {
  const dashboardPage = this.poManager.getDashBoardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();
});

Then('Verify the {string} is diaplyed in the cart', {timeout:100*1000},async function (productName) {
    const myCartPage = this.poManager.getMyCartPage();
    await myCartPage.verifyAndCheckOutItem(productName);
});

When('Enter the valid details and place the order for user {string}', {timeout:100*1000},async function (username) {
  const paymentPage = this.poManager.getPaymentPage();
    await paymentPage.placeOrder(username,'Ind', ' India');
    const thankYouPage = this.poManager.getThankYouPage();
    this.orderId =  await thankYouPage.validateOrder();
});

Then('Verify the orderid is present in the orders history', { timeout: 100 * 1000 },async function () {
  const ordersPage = this.poManager.getOrdersPage();
  await ordersPage.validateOrderInOrdersTable(this.orderId);
    const ordersSummaryPage = this.poManager.getOrdersSummaryPage();
    await ordersSummaryPage.validateOrderInSummary(this.orderId);
});

Given('login to the Ecommerce2 application {string} and {string}', {timeout:100*1000}, async function(username,password){
  const userNameLocator = this.page.locator('#username');
const signin = this.page.locator('#signInBtn');
const passwordLocator = this.page.locator("[type='password']");

 await this.page.goto("https://rahulshettyacademy.com/loginpagePractice/");
    await userNameLocator.type(username);
    await passwordLocator.type(password);
    await signin.click();
});

Then('verify error message is displayed', () => {
	return true;
});
