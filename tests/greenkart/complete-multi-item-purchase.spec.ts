import { test } from '@playwright/test';
import { GreenKartPOManager } from '../pageobjects-ts/GreenKartPOManager.ts';

test.describe('Core shopping and checkout', () => {
  test('Complete a multi-item purchase from catalog through confirmation', async ({ page }) => {
    const poManager = new GreenKartPOManager(page);
    const catalogPage = poManager.getCatalogPage();
    const cartPage = poManager.getCartPage();
    const countryPage = poManager.getCountryPage();

    // 1. Start with an empty cart and confirm the catalog is available.
    await catalogPage.goTo();
    await catalogPage.expectEmptyCart();
    await catalogPage.expectProductVisible('Brocolli - 1 Kg');

    // 2. Add one Apple and two Brocolli.
    const broccoliPrice = await catalogPage.getProductPrice('Brocolli - 1 Kg');
    const applePrice = await catalogPage.getProductPrice('Apple - 1 Kg');
    await catalogPage.addProductToCart('Apple - 1 Kg');
    await catalogPage.addProductToCart('Brocolli - 1 Kg', 2);
    const expectedTotal = broccoliPrice * 2 + applePrice;
    await catalogPage.expectCartItemCount(2);

    // 3. Verify the cart line items and totals.
    await catalogPage.openCart();
    await cartPage.proceedToCheckout();
    await cartPage.expectLineItem('Brocolli - 1 Kg', 2, broccoliPrice);
    await cartPage.expectLineItem('Apple - 1 Kg', 1, applePrice);
    await cartPage.expectTotals(expectedTotal);

    // 4. Select India, accept the terms, and submit the order.
    await cartPage.clickPlaceOrder();
    await countryPage.acceptTermsAndSelectCountry('India');
    await countryPage.submitOrder();
    await countryPage.expectOrderComplete();
  });
});
