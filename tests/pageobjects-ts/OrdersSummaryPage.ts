import {Locator, Page, expect} from '@playwright/test';
export class OrdersSummaryPage{
    page:Page;
    constructor(page:Page){
        this.page =page;
    }
    async validateOrderInSummary(orderId:string){
        await expect(this.page.locator(".col-text")).toContainText(orderId);
    }
}
module.exports = {OrdersSummaryPage};