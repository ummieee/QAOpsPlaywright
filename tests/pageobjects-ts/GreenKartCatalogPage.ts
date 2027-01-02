import { Locator, Page, expect } from '@playwright/test';

export class GreenKartCatalogPage {
  page: Page;
  productCards: Locator;
  cartSummary: Locator;
  cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.product');
    this.cartSummary = page.locator('header table');
    this.cartLink = page.getByRole('link', { name: 'Cart' });
  }

  async goTo() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async expectEmptyCart() {
    await expect(this.cartSummary).toHaveText(/Items\s*:\s*0\s*Price\s*:\s*0/);
  }

  async expectProductVisible(productName: string) {
    await expect(this.page.getByRole('heading', { name: productName, exact: true })).toBeVisible();
  }

  async getProductPrice(productName: string) {
    const priceText = await this.productCard(productName).locator('p').innerText();
    const price = Number(priceText.replace(/[^\d]/g, ''));

    if (!Number.isFinite(price)) {
      throw new Error(`Could not read the displayed price for ${productName}: ${priceText}`);
    }

    return price;
  }

  async addProductToCart(productName: string, quantity = 1) {
    const card = this.productCard(productName);
    const quantityInput = card.getByRole('spinbutton');
    const currentQuantity = Number(await quantityInput.inputValue());

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error(`Product quantity must be a positive integer; received ${quantity}`);
    }

    await expect(card).toHaveCount(1);
    for (let count = currentQuantity; count < quantity; count++) {
      await card.getByRole('link', { name: '+' }).click();
    }
    for (let count = currentQuantity; count > quantity; count--) {
      await card.getByRole('link', { name: '–' }).click();
    }

    await expect(quantityInput).toHaveValue(String(quantity));
    await quantityInput.press('Tab');
    await card.getByRole('button', { name: 'ADD TO CART' }).click();
  }

  async expectCartItemCount(itemCount: number) {
    await expect(this.cartSummary).toHaveText(
      new RegExp(`Items\\s*:\\s*${itemCount}`),
    );
  }

  async openCart() {
    await this.cartLink.click();
  }

  private productCard(productName: string) {
    return this.productCards.filter({
      has: this.page.getByRole('heading', { name: productName, exact: true }),
    });
  }
}

module.exports = { GreenKartCatalogPage };
