import { Page, expect } from '@playwright/test';

export class GreenKartCartPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async proceedToCheckout() {
    await this.page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
  }

  async expectLineItem(productName: string, quantity: number, unitPrice: number) {
    const escapedName = productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const lineTotal = quantity * unitPrice;
    await expect(this.page.getByRole('row', {
      name: new RegExp(`${escapedName}\\s+${quantity}\\s+${unitPrice}\\s+${lineTotal}`),
    })).toBeVisible();
  }

  async expectTotals(total: number) {
    await expect(this.page.locator('body')).toContainText(
      new RegExp(`Total Amount\\s*:\\s*${total}`),
    );
    await expect(this.page.locator('body')).toContainText(/Discount\s*:\s*0%/);
    await expect(this.page.locator('body')).toContainText(
      new RegExp(`Total After Discount\\s*:\\s*${total}`),
    );
  }

  async clickPlaceOrder() {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
  }
}

module.exports = { GreenKartCartPage };
