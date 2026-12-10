import {Locator, Page, expect} from '@playwright/test';
export class PaymentPage {
    page:Page;
    country:Locator;
    CountryDropDown:Locator;
    checkoutButton:Locator;


    constructor(page:Page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.CountryDropDown = page.locator(".ta-results ");
        this.checkoutButton = page.locator(".action__submit");
    }


    async placeOrder(username:string,countryKeys:string, country:string) {
        await this.country.pressSequentially(`${countryKeys}`, { delay: 150 });
        await this.CountryDropDown.first().waitFor();
        const optionsCount = await this.CountryDropDown.locator("button").count();
        for (let i = 0; i < optionsCount; i++) {
            const text = await this.CountryDropDown.locator("button").nth(i).textContent();
            if (text === country) {
                await this.CountryDropDown.locator("button").nth(i).click();
                break;
            }
        }
        expect(this.page.locator(".user__name [type='text']").first()).toHaveText(username);
        await this.checkoutButton.click();
    }
}
module.exports = { PaymentPage };