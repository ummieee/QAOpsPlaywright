import { Page } from '@playwright/test';
import { GreenKartCatalogPage } from './GreenKartCatalogPage.ts';
import { GreenKartCartPage } from './GreenKartCartPage.ts';
import { GreenKartCountryPage } from './GreenKartCountryPage.ts';

export class GreenKartPOManager {
  catalogPage: GreenKartCatalogPage;
  cartPage: GreenKartCartPage;
  countryPage: GreenKartCountryPage;

  constructor(page: Page) {
    this.catalogPage = new GreenKartCatalogPage(page);
    this.cartPage = new GreenKartCartPage(page);
    this.countryPage = new GreenKartCountryPage(page);
  }

  getCatalogPage() {
    return this.catalogPage;
  }

  getCartPage() {
    return this.cartPage;
  }

  getCountryPage() {
    return this.countryPage;
  }
}

module.exports = { GreenKartPOManager };
