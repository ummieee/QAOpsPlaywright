const { url } = require("node:inspector");
const { test, expect } = require('@playwright/test');

test('Security test requeest interception and mocking', async ({ page }) => {

    // login to the application
    const titles = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const product = 'ZARA COAT 3';
    const email = "ukumeshnaik@gmail.com"

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").type("ukumeshnaik@gmail.com");
    await page.locator("#userPassword").type("Umesh@9632");
    await page.locator("#login").click();
    await page.locator(".card-body b").first().waitFor();
    const title = await titles.allTextContents(); //this method doesn't support auto waits hence using above wwait mechanisms
    await page.locator("button[routerlink*='myorders']").click();


    // Intercept the request
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => route.continue({
            url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=640f0e3b1c6d2a7f5c8b456" // modifying url
            //,headers, cookies, method, postData, etc can be modified here
        })
    )
    await page.locator("button:has-text('View')").first().click();
    await page.pause();
    await expect(page.locator(".p").last()).toHaveText("You are not authorize to view this order")
})
