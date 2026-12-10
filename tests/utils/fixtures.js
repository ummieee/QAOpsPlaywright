const base = require('@playwright/test');
const {request, expect} = require('@playwright/test');
const APIUtils = require('./ApIUtils.js');
const loginPayload = {userEmail: "ukumeshnaik@gmail.com", userPassword: "Umesh@9632"};
const orderPayload = {orders: [{
    country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customTest = base.test.extend(
    {
        authenticatedPage: async ({browser}, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client");
            await page.locator("#userEmail").type("ukumeshnaik@gmail.com");
            await page.locator("#userPassword").type("Umesh@9632");
            await page.locator("#login").click();
            await page.waitForLoadState('networkidle');
            await use(page);
            await context.close();
        },
        createOrder: async ({}, use) => {
            const APIContext = await request.newContext();
            const apiUtils = new APIUtils(APIContext, loginPayload);
            const response = await apiUtils.createOrder(orderPayload);
            await use(response);
            await APIContext.dispose();
        },
        testDataForOrder: {
            productName: "ADIDAS ORIGINAL",
        }
    }
); 