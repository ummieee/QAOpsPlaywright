
class OrdersPage {

    constructor(page) {
        this.page = page;
        this.myOrders = page.locator("button[routerlink*='myorders']");
    }

    async validateOrderInOrdersTable(orderId) {
        await this.myOrders.click();
        await this.page.locator("tbody").waitFor();
        const rows = await this.page.locator("tbody tr ");
        for (let i = 0; i < await rows.count(); i++) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }
}
//
module.exports = {OrdersPage};
