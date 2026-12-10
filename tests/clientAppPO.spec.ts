import { test, Page, expect } from '@playwright/test';
import {customTest } from '../tests/utils-ts/test-base.ts'
import { POManager } from './pageobjects-ts/POManager.ts';
const dataSet = JSON.parse(JSON.stringify(require("./utils/testdata.json")));


for(let data of dataSet){
test(`new page test ${data.product}`, async({page})=>{

    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username,data.password);
    const dashboardPage = poManager.getDashBoardPage();
    await dashboardPage.searchProductAddCart(data.product);
    await dashboardPage.navigateToCart();
    const myCartPage = poManager.getMyCartPage();
    await myCartPage.verifyAndCheckOutItem(data.product);
    const paymentPage = poManager.getPaymentPage();
    await paymentPage.placeOrder(data.username,'Ind', ' India');
    const thankYouPage = poManager.getThankYouPage();
    const orderId =  await thankYouPage.validateOrder();
    const ordersPage = poManager.getOrdersPage();
    await ordersPage.validateOrderInOrdersTable(orderId);
    const ordersSummaryPage = poManager.getOrdersSummaryPage();
    await ordersSummaryPage.validateOrderInSummary(orderId);
    });
}

customTest.only('Client app login using test fixture', async({page,testDataForOrder})=>{
     const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
    const dashboardPage = poManager.getDashBoardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.product);
    await dashboardPage.navigateToCart();
    const myCartPage = poManager.getMyCartPage();
    
})

