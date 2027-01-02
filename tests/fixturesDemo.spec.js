const {test, expect} = require('@playwright/test');
const {customTest} = require('../tests/utils/fixtures.js');


customTest("@Fixtures Custom Fixtures demo", async ({authenticatedPage, createOrder, testDataForOrder
})=>{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
})