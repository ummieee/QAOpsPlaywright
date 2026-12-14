import { test } from '@playwright/test';
import { GreenKartPOManager } from '../pageobjects-ts/GreenKartPOManager.ts';

test.describe('Core shopping and checkout', () => {
  test('Block checkout until terms are accepted', async ({ page }) => {
    const poManager = new GreenKartPOManager(page);
    const catalogPage = poManager.getCatalogPage();
    const cartPage = poManager.getCartPage();
    const countryPage = poManager.getCountryPage();

    // 1. Add one item and open the country selection step.
    await catalogPage.goTo();
    await catalogPage.expectEmptyCart();
    await catalogPage.addProductToCart('Brocolli - 1 Kg');
    await catalogPage.openCart();
    await cartPage.proceedToCheckout();
    await cartPage.clickPlaceOrder();
    await countryPage.expectReadyForSubmission();

    // 2. Confirm submission is blocked until terms are accepted.
    await countryPage.submitWithoutAcceptingTerms();
    await countryPage.expectTermsValidation();

    // 3. Accept the terms, select India, and submit the order.
    await countryPage.acceptTermsAndSelectCountry('India');
    await countryPage.submitOrder();
    await countryPage.expectOrderComplete();
  });
});
