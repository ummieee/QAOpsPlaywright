import {Locator, Page, expect} from '@playwright/test';
export class MyCartPage{
    page:Page;
    cartItems:Locator;
    constructor(page:Page){
        this.page = page;
        this.cartItems = page.locator("div li");
    }
    async verifyAndCheckOutItem(product:string){
        await this.cartItems.first().waitFor();
        const bool = await this.page.locator(`h3:has-text("${product}")`).isVisible();
        expect(bool).toBeTruthy();
        await this.page.locator("button:has-text('Checkout')").click();
    }
}
module.exports = {MyCartPage};