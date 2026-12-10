const {expect} = require('@playwright/test');
class MyCartPage{
    constructor(page){
        this.page = page;
        this.cartItems = page.locator("div li");
    }
    async verifyAndCheckOutItem(product){
        await this.cartItems.first().waitFor();
        const bool = await this.page.locator(`h3:has-text("${product}")`).isVisible();
        expect(bool).toBeTruthy();
        await this.page.locator("button:has-text('Checkout')").click();
    }
}
module.exports = {MyCartPage};