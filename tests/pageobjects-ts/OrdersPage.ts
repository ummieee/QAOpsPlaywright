import {Locator, Page, expect} from '@playwright/test';

export class OrdersPage {

    page:Page;
    myOrders:Locator;

    constructor(page:Page) {
        this.page = page;
        this.myOrders = page.locator("button[routerlink*='myorders']");
    }

    async validateOrderInOrdersTable(orderId:string) {
        await this.myOrders.click();
        await this.page.locator("tbody").waitFor();
        const rows = await this.page.locator("tbody tr ");
        for (let i = 0; i < await rows.count(); i++) {
            const rowOrderId:string = await rows.nth(i).locator("th").textContent()??"";
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;  
            }
        }
    }
}
module.exports = {OrdersPage};