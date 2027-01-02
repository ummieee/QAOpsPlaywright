import { Locator, Page, expect } from '@playwright/test';

export class GreenKartCountryPage {
  page: Page;
  countrySelector: Locator;
  termsCheckbox: Locator;
  proceedButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countrySelector = page.getByRole('combobox');
    this.termsCheckbox = page.getByRole('checkbox');
    this.proceedButton = page.getByRole('button', { name: 'Proceed' });
  }

  async expectReadyForSubmission() {
    await expect(this.countrySelector).toBeVisible();
    await expect(this.termsCheckbox).not.toBeChecked();
    await expect(this.proceedButton).toBeVisible();
  }

  async submitWithoutAcceptingTerms() {
    await this.proceedButton.click();
  }

  async expectTermsValidation() {
    await expect(this.page.getByText('Please accept Terms & Conditions - Required')).toBeVisible();
    await expect(this.countrySelector).toBeVisible();
  }

  async acceptTermsAndSelectCountry(country: string) {
    await this.countrySelector.selectOption(country);
    await this.termsCheckbox.check();
  }

  async submitOrder() {
    await this.proceedButton.click();
  }

  async expectOrderComplete() {
    await expect(this.page.getByText(/Thank you, your order has been placed successfully/)).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Home' })).toBeVisible();
  }
}

module.exports = { GreenKartCountryPage };
