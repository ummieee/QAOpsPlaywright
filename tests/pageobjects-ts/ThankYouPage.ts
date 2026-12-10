import {Locator, Page, expect} from '@playwright/test';
export class ThankYouPage{
    page:Page;
    thankYouText:Locator;
    orderIdElement:Locator;

    constructor(page:Page){
        this.page = page;
        this.thankYouText = page.locator(".hero-primary");
        this.orderIdElement = page.locator("td.em-spacer-1 label:not([routerlink])");
    }

    async validateOrder(){
        await expect(this.thankYouText).toHaveText(" Thankyou for the order. ");
        const orderIdText:string = await this.orderIdElement.textContent()??"";
        const orderId = orderIdText.replace(/\|/g,"").trim();
        console.log(orderId);
        return orderId;
    }

}
module.exports = {ThankYouPage};