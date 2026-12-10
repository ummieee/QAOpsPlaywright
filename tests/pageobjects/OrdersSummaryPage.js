const {expect} = require('@playwright/test');
class OrdersSummaryPage{
    constructor(page){
        this.page =page;
    }
    async validateOrderInSummary(orderId){
        await expect(this.page.locator(".col-text")).toContainText(orderId);
    }
}
module.exports = {OrdersSummaryPage};